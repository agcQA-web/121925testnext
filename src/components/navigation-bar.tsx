"use client";

import { Search, Menu, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NavigationBar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="text-primary text-3xl font-bold"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Wanderbnb
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
            <div className="relative w-full group">
              <div className="flex items-center w-full border rounded-full shadow-sm hover:shadow-md transition-all duration-200 bg-white">
                <div className="flex-1 px-6 py-3 border-r">
                  <div className="text-xs font-semibold text-foreground">
                    Where
                  </div>
                  <input
                    type="text"
                    placeholder="Search destinations"
                    className="w-full text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex-1 px-6 py-3 border-r">
                  <div className="text-xs font-semibold text-foreground">
                    Check in
                  </div>
                  <input
                    type="text"
                    placeholder="Add dates"
                    className="w-full text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex-1 px-6 py-3">
                  <div className="text-xs font-semibold text-foreground">
                    Guests
                  </div>
                  <input
                    type="text"
                    placeholder="Add guests"
                    className="w-full text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <Button
                  size="icon"
                  className="mr-2 h-12 w-12 rounded-full bg-primary hover:bg-primary/90 shadow-md"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Search Icon - Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-full"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant={"destructive"}
              className="hidden lg:inline-flex text-sm font-medium"
            >
              Become a host
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex rounded-full"
            >
              <Globe className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-full pl-3 pr-3 py-2 border-muted hover:shadow-md transition-shadow"
            >
              <Menu className="h-4 w-4" />
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
