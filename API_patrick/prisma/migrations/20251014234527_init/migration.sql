/*
  Warnings:

  - You are about to drop the `Tarefa` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Tarefa";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Carros" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "modelo" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "marca" TEXT NOT NULL
);
