import { create } from 'zustand';

export interface Link {
  id: string | number;
  shortUrl: string;
  originalUrl: string;
  clicks: number;
}

interface LinkStore {
  links: Link[];
  isLoading: boolean;
  fetchLinks: () => Promise<void>;
  addLink: (link: Omit<Link, 'id' | 'clicks'>) => Promise<void>;
  deleteLink: (id: string | number, shortUrl: string) => Promise<void>;
}

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3333";
const getFrontendUrl = () => typeof window !== 'undefined' ? window.location.host : 'brev.ly';

export const useLinkStore = create<LinkStore>((set) => ({
  links: [],
  isLoading: false,

  fetchLinks: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_URL}/api/links`);
      const data = await response.json();
      const formattedLinks = data.map((item: any) => ({
        id: item.id,
        shortUrl: `${getFrontendUrl()}/${item.code}`,
        originalUrl: item.originalUrl,
        clicks: item.accessCount,
      }));
      set({ links: formattedLinks });
    } catch (error) {
      console.error("Failed to fetch links", error);
    } finally {
      set({ isLoading: false });
    }
  },

  addLink: async (link) => {
    const code = link.shortUrl.split("/").pop() || "";
    const response = await fetch(`${API_URL}/api/links`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ originalUrl: link.originalUrl, code }),
    });

    if (!response.ok) {
      if (response.status === 409) {
        throw new Error("Code already exists");
      }
      throw new Error("Failed to add link");
    }

    const item = await response.json();
    set((state) => ({
      links: [
        {
          id: item.id,
          shortUrl: `${getFrontendUrl()}/${item.code}`,
          originalUrl: item.originalUrl,
          clicks: item.accessCount,
        },
        ...state.links,
      ]
    }));
  },

  deleteLink: async (id, shortUrl) => {
    try {
      const code = shortUrl.split("/").pop() || "";
      const response = await fetch(`${API_URL}/api/links/${code}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete link");
      }

      set((state) => ({
        links: state.links.filter((link) => String(link.id) !== String(id))
      }));
    } catch (error) {
      console.error("Failed to delete link", error);
      throw error;
    }
  },
}));
