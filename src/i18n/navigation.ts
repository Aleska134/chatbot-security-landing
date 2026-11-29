import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Versiones de Link, useRouter, etc. que conocen el idioma actual.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
