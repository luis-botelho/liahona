-- Consentimento explícito para exibição do WhatsApp do recrutador (LGPD)
ALTER TABLE "RecruiterProfile" ADD COLUMN "whatsappOptIn" BOOLEAN NOT NULL DEFAULT false;
