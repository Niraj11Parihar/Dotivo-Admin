"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ThemesPage() {
  const [themes] = useState([]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Wallpaper Themes</h1>
          <p className="text-muted-foreground">Manage and configure wallpaper themes for the mobile app.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Theme
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Themes ({themes.length})</CardTitle>
          <CardDescription>A list of all active wallpaper themes.</CardDescription>
        </CardHeader>
        <CardContent>
          {themes.length === 0 ? (
            <div className="text-center p-8 text-muted-foreground">No themes found. Adding themes is coming soon!</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Primary Color</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Theme rows will go here */}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
