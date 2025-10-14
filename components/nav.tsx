import Link from "next/link";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Drop this component into your layout.tsx or any page.
// Example: <Navbar firstName="Arjun" />
export default function Navbar({ firstName = "User", avatarUrl = "" }: { firstName?: string; avatarUrl?: string }) {
  return (
    <header className="sticky top-0 z-50 bg-background backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: Logo placeholder (empty icon) */}
          <Link href="/" className="justify-self-start flex items-center gap-2" aria-label="Home">
            <span className="inline-block h-8 w-8 rounded-full border" />
          </Link>

          {/* Center: Navigation */}
          <NavigationMenu className="justify-self-center">
            <NavigationMenuList className="gap-6">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/analytics" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Analytics
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/pathway" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Pathway
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right: Avatar + first name */}
          <div className="justify-self-end flex items-center gap-3">
            <span className="text-sm font-medium leading-none">{firstName}</span>
            <Avatar className="h-8 w-8">
              {/* Provide an image URL via avatarUrl prop if you have one */}
              <AvatarImage src={avatarUrl} alt={firstName} />
              <AvatarFallback>{firstName?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
