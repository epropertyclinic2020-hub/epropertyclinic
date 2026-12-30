import "server-only";
import { cache } from "react";
import { db } from "@/lib/server-db";

export const readProperty = cache((id: string) => db.getPropertyById(id));
