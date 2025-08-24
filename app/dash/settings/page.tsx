import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1">
        <Header />
        <main className="p-4 md:p-6 space-y-6">
          <h1 className="text-3xl font-bold">Settings</h1>
          <Card>
            <CardHeader>
              <CardTitle>Alert Settings</CardTitle>
              <CardDescription>
                Configure your notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="email-alerts">Email Alerts</Label>
                <Switch id="email-alerts" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sms-alerts">SMS Alerts</Label>
                <Switch id="sms-alerts" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="push-notifications">Push Notifications</Label>
                <Switch id="push-notifications" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="downtime-alerts">Downtime Alerts</Label>
                <Switch id="downtime-alerts" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="performance-alerts">Performance Alerts</Label>
                <Switch id="performance-alerts" />
              </div>
              <Button className="w-full mt-4 " variant="outline">
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
