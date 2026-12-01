ALTER TABLE `notifications`
ADD COLUMN `conversationId` BIGINT NULL,
ADD INDEX `notifications_conversationId_idx` (`conversationId`);