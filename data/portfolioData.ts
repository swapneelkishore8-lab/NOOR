export interface PortfolioItem {
  id: number;
  src: string;
  category: string;
  colSpan: string;
  rowSpan: string;
  instagramUrl?: string;
  videoUrl?: string;
}

export const portfolioData: PortfolioItem[] = [
  { 
    id: 1, 
    src: "/images/portfolio-new-1.jpeg", 
    category: "Bridal", 
    colSpan: "col-span-1 md:col-span-2", 
    rowSpan: "row-span-2"
  },
  { 
    id: 2, 
    src: "/images/portfolio-new-2.jpeg", 
    category: "Engagement", 
    colSpan: "col-span-1", 
    rowSpan: "row-span-1"
  },
  { 
    id: 3, 
    src: "/images/portfolio-new-3.jpeg", 
    category: "Party", 
    colSpan: "col-span-1", 
    rowSpan: "row-span-1"
  },
  { 
    id: 4, 
    src: "/images/portfolio-new-4.jpeg", 
    category: "Reception", 
    colSpan: "col-span-1 md:col-span-2", 
    rowSpan: "row-span-1"
  },
  { 
    id: 5, 
    src: "/images/portfolio-new-5.jpeg", 
    category: "Editorial", 
    colSpan: "col-span-1", 
    rowSpan: "row-span-1"
  }
];
