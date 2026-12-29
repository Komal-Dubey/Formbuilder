"use client";

import { useState } from "react";
import { TimeText } from "@/components/shared/time-text";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminUser } from "@/lib/admin";

export function UserTable({ users }: { users: AdminUser[] }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const found = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(query)
  );

  return (
    <section className="min-w-0 rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
        <h2 className="font-semibold">Users</h2>
        <Input
          type="search"
          aria-label="Search users"
          placeholder="Search name or email"
          className="w-full sm:w-64"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-4 sm:px-5">User</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="text-right">Forms</TableHead>
            <TableHead className="px-4 text-right sm:px-5">Responses</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {found.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="max-w-64 px-4 py-3 sm:px-5">
                <p className="flex items-center gap-2 font-medium">
                  <span className="truncate">{user.name}</span>
                  {user.isAdmin && <Badge variant="secondary">Admin</Badge>}
                </p>
                <p className="truncate text-muted-foreground">{user.email}</p>
              </TableCell>
              <TableCell>
                <TimeText value={user.joinedAt} />
              </TableCell>
              <TableCell className="text-right tabular-nums">{user.forms}</TableCell>
              <TableCell className="px-4 text-right tabular-nums sm:px-5">
                {user.responses}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {found.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">No user found.</p>
      )}
    </section>
  );
}
