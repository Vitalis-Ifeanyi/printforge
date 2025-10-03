export type RootLayoutProps = {
  children: React.ReactNode;
};

export type Model = {
  id: number;
  name: string;
  description: string;
  likes: number;
  image: string;
  category: string;
  dateAdded: string;
};

export type Category = {
  displayName: string;
  slug: string;
};

export type CategoriesData = {
  categories: Category[];
};

export type ModelCardProps = {
  model: Model;
};

export type ModelsPageProps = {
  searchParams: {
    searchTerms?: string;
  };
};

export type ModelGridProps = {
  title: string;
  models: Model[];
};

export type PillProps = {
  children: React.ReactNode;
  className?: string;
};

export type ParamProps = {
  params: Promise<{ id: string }>;
};

export type CategoryParamProps = {
  params: Promise<{ categoryName: string }>;
  searchParams: {
    searchTerms?: string;
  };
};

export type NavLinkProps = {
  href: string;
  isActive?: boolean;
  children: React.ReactNode;
};

export type GetModelsParams = {
  category?: string;
};
