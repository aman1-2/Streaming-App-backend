import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export const createMovie = async (movieId) => {
    const response = await prisma.movie.create({
        data: {
            movieId,
            processingStatus: "PENDING",
        }
    });
    return response;
};
export const updateMovieStatus = async (movieId, status) => {
    const response = await prisma.movie.update({
        where: {
            movieId
        },
        data: {
            processingStatus: status
        }
    });
    return response;
};
export const getMovieStatus = async (movieId) => {
    return prisma.movie.findUnique({
        where: {
            movieId,
        },
        select: {
            processingStatus: true,
        },
    });
};
//# sourceMappingURL=movie.repository.js.map