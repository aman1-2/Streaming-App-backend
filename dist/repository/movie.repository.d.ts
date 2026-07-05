export declare const createMovie: (movieId: string) => Promise<{
    id: string;
    movieId: string;
    processingStatus: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const updateMovieStatus: (movieId: string, status: string) => Promise<{
    id: string;
    movieId: string;
    processingStatus: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const getMovieStatus: (movieId: string) => Promise<{
    processingStatus: string;
} | null>;
//# sourceMappingURL=movie.repository.d.ts.map