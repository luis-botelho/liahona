-- Preferências básicas de notificação (EPIC-008)
ALTER TABLE "User" ADD COLUMN "notifyByEmail" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "User" ADD COLUMN "notifyByWhatsapp" BOOLEAN NOT NULL DEFAULT false;
