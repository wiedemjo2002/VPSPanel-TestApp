CREATE TABLE "DeploymentCheck" (
    "id" SERIAL NOT NULL,
    "version" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DeploymentCheck_pkey" PRIMARY KEY ("id")
);
