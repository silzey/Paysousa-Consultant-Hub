import Link from "next/link";
import { MountainIcon } from "@/components/icons";
import { accessibility } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <MountainIcon className="h-6 w-6" />
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Paysousa Consultant Hub. All rights reserved.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <button className="text-sm text-muted-foreground underline-offset-4 hover:underline">Accessibility Statement</button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{accessibility.title}</DialogTitle>
              <DialogDescription>
                {accessibility.content}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </footer>
  );
}
