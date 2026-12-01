-- AlterTable
ALTER TABLE `messages` ADD COLUMN `deletedForEveryoneAt` DATETIME(3) NULL,
    ADD COLUMN `deletedForReceiverAt` DATETIME(3) NULL,
    ADD COLUMN `deletedForSenderAt` DATETIME(3) NULL;
