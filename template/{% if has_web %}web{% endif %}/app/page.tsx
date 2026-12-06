import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ModeToggle from "@/components/layout/mode-toggle";
import themeConfig from "@/configs/themeConfig";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col px-4 py-6">
      <header className="flex items-center justify-between">
        <h1 className="text-base font-semibold tracking-tight">
          {themeConfig.templateName}
        </h1>
        <ModeToggle />
      </header>
      <div className="flex flex-1 items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Getting started</CardTitle>
            <CardDescription>
              vinext + Cloudflare + shadcn/ui on the DevArts Lab theme.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Badge>radix-nova</Badge>
            <Badge variant="outline">neutral</Badge>
          </CardContent>
          <CardFooter>
            <Button size="sm">Continue</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
