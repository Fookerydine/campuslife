-- AlterTable
ALTER TABLE `users` ADD COLUMN `emailVerificationOtpExpiry` DATETIME(3) NULL,
    ADD COLUMN `emailVerificationOtpHash` VARCHAR(191) NULL,
    ADD COLUMN `emailVerified` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `passwordResetTokenExpiry` DATETIME(3) NULL,
    ADD COLUMN `passwordResetTokenHash` VARCHAR(191) NULL;
