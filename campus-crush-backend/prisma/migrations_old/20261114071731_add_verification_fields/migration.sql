-- AlterTable
ALTER TABLE `users` ADD COLUMN `ageVerifiedAt` DATETIME(3) NULL,
    ADD COLUMN `isCollegeVerified` BOOLEAN NOT NULL DEFAULT false;
