import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Link, useRouter and friends that know the current language.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
