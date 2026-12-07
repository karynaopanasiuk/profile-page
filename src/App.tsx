import { useState } from "react"
import {
  LockRegular,
  MailRegular,
  MapPinRegular,
  NotificationRegular,
  Settings3Regular,
  User3Regular,
} from "@mingcute/react/core-regular"

import { AccountTab } from "@/components/profile/account-tab"
import { NotificationsTab } from "@/components/profile/notifications-tab"
import { ProfileTab } from "@/components/profile/profile-tab"
import { SecurityTab } from "@/components/profile/security-tab"
import {
  getFullName,
  getInitials,
  initialProfile,
  roles,
  type Profile,
} from "@/components/profile/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Toaster } from "@/components/ui/sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function App() {
  const [profile, setProfile] = useState<Profile>(initialProfile)
  const fullName = getFullName(profile)
  const roleLabel = roles.find((role) => role.value === profile.role)?.label

  return (
    <main className="min-h-svh bg-muted/40 px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar className="size-20">
            {profile.avatarUrl && <AvatarImage src={profile.avatarUrl} alt={fullName} />}
            <AvatarFallback className="text-2xl">
              {getInitials(fullName) || "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-2xl font-semibold">{fullName}</h1>
              <Badge>Pro</Badge>
              <Badge variant="outline">Пошту підтверджено</Badge>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {roleLabel && <span>{roleLabel}</span>}
              <span className="flex items-center gap-1">
                <MailRegular size={16} />
                {profile.email}
              </span>
              {profile.city && (
                <span className="flex items-center gap-1">
                  <MapPinRegular size={16} />
                  {profile.city}
                </span>
              )}
            </div>
          </div>
        </header>

        <Tabs defaultValue="profile" className="gap-4">
          <TabsList className="w-full sm:w-fit">
            <TabsTrigger value="profile">
              <User3Regular className="max-sm:hidden" />
              Профіль
            </TabsTrigger>
            <TabsTrigger value="account">
              <Settings3Regular className="max-sm:hidden" />
              Акаунт
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <NotificationRegular className="max-sm:hidden" />
              Сповіщення
            </TabsTrigger>
            <TabsTrigger value="security">
              <LockRegular className="max-sm:hidden" />
              Безпека
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <ProfileTab profile={profile} onSave={setProfile} />
          </TabsContent>
          <TabsContent value="account">
            <AccountTab />
          </TabsContent>
          <TabsContent value="notifications">
            <NotificationsTab />
          </TabsContent>
          <TabsContent value="security">
            <SecurityTab />
          </TabsContent>
        </Tabs>
      </div>
      <Toaster position="bottom-right" />
    </main>
  )
}

export default App
