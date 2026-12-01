-- CreateTable
CREATE TABLE `archived_conversations` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `operationalConversationId` BIGINT NOT NULL,
    `userOneId` INTEGER NOT NULL,
    `userTwoId` INTEGER NOT NULL,
    `userOneName` VARCHAR(191) NOT NULL,
    `userTwoName` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `archived_conversations_operationalConversationId_key`(`operationalConversationId`),
    INDEX `archived_conversations_userOneId_idx`(`userOneId`),
    INDEX `archived_conversations_userTwoId_idx`(`userTwoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `archived_messages` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `archivedConversationId` BIGINT NOT NULL,
    `operationalMessageId` BIGINT NOT NULL,
    `senderId` INTEGER NOT NULL,
    `receiverId` INTEGER NOT NULL,
    `senderName` VARCHAR(191) NOT NULL,
    `receiverName` VARCHAR(191) NOT NULL,
    `content` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `archived_messages_operationalMessageId_key`(`operationalMessageId`),
    INDEX `archived_messages_archivedConversationId_createdAt_idx`(`archivedConversationId`, `createdAt`),
    INDEX `archived_messages_senderId_idx`(`senderId`),
    INDEX `archived_messages_receiverId_idx`(`receiverId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `archive_deletion_logs` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `archivedConversationId` BIGINT NOT NULL,
    `archivedMessageId` BIGINT NULL,
    `requestedBy` INTEGER NOT NULL,
    `deletionType` VARCHAR(191) NOT NULL,
    `deletedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `archive_deletion_logs_archivedConversationId_idx`(`archivedConversationId`),
    INDEX `archive_deletion_logs_archivedMessageId_idx`(`archivedMessageId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `archived_messages` ADD CONSTRAINT `archived_messages_archivedConversationId_fkey` FOREIGN KEY (`archivedConversationId`) REFERENCES `archived_conversations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `archive_deletion_logs` ADD CONSTRAINT `archive_deletion_logs_archivedConversationId_fkey` FOREIGN KEY (`archivedConversationId`) REFERENCES `archived_conversations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `archive_deletion_logs` ADD CONSTRAINT `archive_deletion_logs_archivedMessageId_fkey` FOREIGN KEY (`archivedMessageId`) REFERENCES `archived_messages`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
