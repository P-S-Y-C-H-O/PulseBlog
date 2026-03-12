-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "affiliation" TEXT DEFAULT '',
ADD COLUMN     "bio" TEXT DEFAULT '',
ADD COLUMN     "clusterId" TEXT;
