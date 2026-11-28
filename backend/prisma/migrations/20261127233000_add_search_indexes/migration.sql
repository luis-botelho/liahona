-- Índices para os filtros da busca (EPIC-006)
CREATE INDEX "Opportunity_type_createdAt_idx" ON "Opportunity"("type", "createdAt" DESC);
CREATE INDEX "Opportunity_category_createdAt_idx" ON "Opportunity"("category", "createdAt" DESC);
CREATE INDEX "Opportunity_location_createdAt_idx" ON "Opportunity"("location", "createdAt" DESC);
CREATE INDEX "Opportunity_tags_idx" ON "Opportunity" USING GIN ("tags");
CREATE INDEX "WorkerProfile_discoverable_idx" ON "WorkerProfile"("discoverableByRecruiters", "updatedAt" DESC);
