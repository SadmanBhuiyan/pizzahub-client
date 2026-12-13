"use client";

import { useEffect, useState } from "react";
import { Ban, Search, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getAdminUsers, setUserBlocked } from "@/lib/api";
import { formatDate, initials } from "@/lib/format";
import { DashboardHeading, EmptyState } from "@/components/dashboard/ui";
import ConfirmDialog from "@/components/dashboard/confirm-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const roles = ["All", "customer", "vendor", "admin"];

export default function AdminUsersPage() {
  const { data: session } = authClient.useSession();
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      getAdminUsers({ role, search })
        .then((data) => {
          if (active) setUsers(data.users || []);
        })
        .catch((error) => toast.error(error.message))
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [role, search]);

  const handleBlock = async (user) => {
    const nextValue = !user.isBlocked;

    setBusyId(user._id);

    try {
      const data = await setUserBlocked(user._id, nextValue);
      toast.success(data.message);
      setUsers((current) =>
        current.map((entry) =>
          entry._id === user._id ? { ...entry, isBlocked: nextValue } : entry
        )
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Manage users"
        title="People on PizzaHub"
        description="Block accounts that break the rules. Blocked users are signed out and cannot log back in."
      />

      <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/8 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email or shop..."
            className="h-10 bg-surface pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {roles.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setRole(entry)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold capitalize transition ${
                role === entry
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-ink-soft ring-1 ring-border"
              }`}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : users.length === 0 ? (
        <EmptyState
          title="No users found"
          description="Try a different search term or role filter."
          icon={Users}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-foreground/8">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const isSelf = user._id === session?.user?.id;
                const isAdmin = user.role === "admin";

                return (
                  <TableRow key={user._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarImage src={user.image || ""} alt={user.name} />
                          <AvatarFallback className="bg-basil-soft text-basil">
                            {initials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-xs text-ink-soft">{user.email}</p>
                          {user.businessName && (
                            <p className="text-xs text-ink-soft">{user.businessName}</p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          user.role === "admin"
                            ? "bg-tomato-soft text-primary"
                            : user.role === "vendor"
                              ? "bg-basil-soft text-basil"
                              : "bg-muted text-ink-soft"
                        }
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-ink-soft">
                      {formatDate(user.createdAt)}
                    </TableCell>
                    <TableCell>
                      {user.isBlocked ? (
                        <Badge className="bg-tomato-soft text-destructive">Blocked</Badge>
                      ) : (
                        <Badge className="bg-basil-soft text-basil">
                          <ShieldCheck className="size-3" /> Active
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <ConfirmDialog
                        trigger={
                          <Button
                            variant={user.isBlocked ? "outline" : "ghost"}
                            size="xs"
                            disabled={isSelf || isAdmin || busyId === user._id}
                          >
                            <Ban className="size-3.5" />
                            {user.isBlocked ? "Unblock" : "Block"}
                          </Button>
                        }
                        title={`${user.isBlocked ? "Unblock" : "Block"} ${user.name}?`}
                        description={
                          user.isBlocked
                            ? `${user.name} will be able to sign in and use PizzaHub again.`
                            : `${user.name} will be signed out and cannot use protected features until unblocked.`
                        }
                        confirmLabel={user.isBlocked ? "Unblock" : "Block"}
                        destructive={!user.isBlocked}
                        onConfirm={() => handleBlock(user)}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
