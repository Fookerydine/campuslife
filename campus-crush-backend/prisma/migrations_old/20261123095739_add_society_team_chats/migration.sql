-- DropForeignKey
ALTER TABLE `society_messages` DROP FOREIGN KEY `society_messages_societyId_fkey`;

-- DropIndex
DROP INDEX `society_messages_societyId_createdAt_idx` ON `society_messages`;

-- AlterTable
ALTER TABLE `society_messages` ADD COLUMN `chatType` VARCHAR(191) NOT NULL DEFAULT 'LEADERSHIP',
    ADD COLUMN `teamId` INTEGER NULL;

-- CreateTable
CREATE TABLE `society_teams` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `societyId` INTEGER NOT NULL,
    `leaderId` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `society_teams_leaderId_idx`(`leaderId`),
    UNIQUE INDEX `society_teams_societyId_name_key`(`societyId`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `society_team_members` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `teamId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `society_team_members_userId_idx`(`userId`),
    UNIQUE INDEX `society_team_members_teamId_userId_key`(`teamId`, `userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `society_messages_societyId_chatType_createdAt_idx` ON `society_messages`(`societyId`, `chatType`, `createdAt`);

-- CreateIndex
CREATE INDEX `society_messages_teamId_createdAt_idx` ON `society_messages`(`teamId`, `createdAt`);

-- AddForeignKey
ALTER TABLE `society_messages` ADD CONSTRAINT `society_messages_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `society_teams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `society_teams` ADD CONSTRAINT `society_teams_societyId_fkey` FOREIGN KEY (`societyId`) REFERENCES `societies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `society_teams` ADD CONSTRAINT `society_teams_leaderId_fkey` FOREIGN KEY (`leaderId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `society_team_members` ADD CONSTRAINT `society_team_members_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `society_teams`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `society_team_members` ADD CONSTRAINT `society_team_members_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
