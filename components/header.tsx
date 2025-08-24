import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Summary</h1>
        <p className="text-muted-foreground">
          Welcome, it's great to see you again!
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="What are you looking for?"
            className="w-[300px] pl-8"
          />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <span className="sr-only">Toggle user menu</span>
          <div className="size-6 rounded-full bg-primary" />
        </Button>
      </div>
    </header>
  );
}
