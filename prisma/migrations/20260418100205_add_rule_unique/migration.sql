/*
  Warnings:

  - A unique constraint covering the columns `[diseaseId,foodId]` on the table `Rule` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Rule_diseaseId_foodId_key" ON "Rule"("diseaseId", "foodId");
