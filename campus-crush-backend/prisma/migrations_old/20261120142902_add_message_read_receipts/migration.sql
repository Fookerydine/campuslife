-- AlterTable
ALTER TABLE `messages` ADD COLUMN `deliveredAt` DATETIME(3) NULL,
    ADD COLUMN `readAt` DATETIME(3) NULL;
