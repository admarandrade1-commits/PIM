export interface Category {
    id:           number;
    code:         string;
    path:         string;
    depth:        number;
    translations: CategoryTranslations;
}

export interface CategoryTranslations {
    [locale: string]: CategoryTranslation;
}

export interface CategoryTranslation {
    name: string;
    slug: string;
}
