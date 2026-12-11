"use client";

import { DashboardHeading } from "@/components/dashboard/ui";
import MenuItemForm from "@/components/dashboard/menu-item-form";

export default function NewMenuItemPage() {
  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Menu management"
        title="Add a menu item"
        description="Add the details customers will see. An admin approves new items before they go live."
      />
      <MenuItemForm mode="create" />
    </div>
  );
}
