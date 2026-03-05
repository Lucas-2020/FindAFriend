-- AlterTable
ALTER TABLE "pets" ADD COLUMN     "requirements" TEXT[] DEFAULT ARRAY[]::TEXT[];
