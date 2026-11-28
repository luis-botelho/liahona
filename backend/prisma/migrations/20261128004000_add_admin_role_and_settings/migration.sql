-- Administração e governança (EPIC-007)
ALTER TYPE "UserRole" ADD VALUE 'ADMIN';

CREATE TABLE "PlatformSetting" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "PlatformSetting_pkey" PRIMARY KEY ("key")
);

INSERT INTO "PlatformSetting" ("key", "value", "updatedAt")
VALUES
    ('platformName', 'LIA', CURRENT_TIMESTAMP),
    ('supportEmail', 'contato@lia.org.br', CURRENT_TIMESTAMP),
    ('maintenanceMode', 'false', CURRENT_TIMESTAMP)
ON CONFLICT ("key") DO NOTHING;
