"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Inbox, RotateCcw } from "lucide-react"
import { EmptyState, ErrorState } from "@/components/brand/states"
import { SuccessBurst } from "@/components/brand/success-burst"
import { PopIn } from "@/components/brand/pop-in"
import { TaskCard, type TaskCardData } from "@/components/brand/task-card"
import { BottomNav, SideNav } from "@/components/shell/nav"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { TASK_CATEGORIES, URGENCIES } from "@/lib/catalog"

export function FormDemo() {
  return (
    <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="sg-title">Title</Label>
        <Input id="sg-title" placeholder="help me move a couch" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="sg-price">Pay</Label>
        <Input id="sg-price" inputMode="decimal" placeholder="$40" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="sg-invalid">Invalid input</Label>
        <Input id="sg-invalid" aria-invalid defaultValue="gmail.com" aria-describedby="sg-invalid-msg" />
        <p id="sg-invalid-msg" className="text-sm text-danger">
          HUSTL is .edu only
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="sg-category">Category</Label>
        <Select defaultValue="moving">
          <SelectTrigger id="sg-category" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TASK_CATEGORIES.map((c) => (
              <SelectItem key={c.key} value={c.key}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="sg-desc">Description</Label>
        <Textarea id="sg-desc" placeholder="it's a 3-seater, there's an elevator, I'll help lift." />
      </div>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-medium">Urgency</legend>
        <RadioGroup defaultValue="today" className="flex flex-wrap gap-x-5 gap-y-0">
          {URGENCIES.map((u) => (
            <div key={u.key} className="flex min-h-11 items-center gap-2">
              <RadioGroupItem id={`sg-u-${u.key}`} value={u.key} />
              <Label htmlFor={`sg-u-${u.key}`}>{u.label}</Label>
            </div>
          ))}
        </RadioGroup>
      </fieldset>
      <div className="flex flex-col gap-4">
        <div className="flex min-h-11 items-center gap-3">
          <Switch id="sg-switch" defaultChecked />
          <Label htmlFor="sg-switch">Push notifications</Label>
        </div>
        <div className="flex min-h-11 items-center gap-3">
          <Checkbox id="sg-check" />
          <Label htmlFor="sg-check">Accept cash at meetup</Label>
        </div>
      </div>
    </form>
  )
}

export function TabsDemo() {
  return (
    <Tabs defaultValue="tasks" className="w-full">
      <TabsList className="w-full sm:w-fit">
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="services">Services</TabsTrigger>
        <TabsTrigger value="market">Market</TabsTrigger>
      </TabsList>
      <TabsContent value="tasks" className="pt-3 text-sm text-muted-foreground">
        short gigs, right now.
      </TabsContent>
      <TabsContent value="services" className="pt-3 text-sm text-muted-foreground">
        student pros, real reviews.
      </TabsContent>
      <TabsContent value="market" className="pt-3 text-sm text-muted-foreground">
        used stuff, no shipping.
      </TabsContent>
    </Tabs>
  )
}

export function FeedbackDemo() {
  const [show, setShow] = useState(true)
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-card bg-surface p-4 ring-1 ring-line">
        <SuccessBurst show={show} title="task completed" body="$40 released to Jordan. leave a review?" />
        <div className="flex justify-center pb-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setShow(false)
              requestAnimationFrame(() => setShow(true))
            }}
          >
            <RotateCcw /> replay
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Button variant="secondary" onClick={() => toast.success("offer sent. we'll ping you when they answer.")}>
          Show success toast
        </Button>
        <Button variant="secondary" onClick={() => toast.error("couldn't send that. try again?")}>
          Show error toast
        </Button>
        <Button variant="secondary" onClick={() => toast("keep it on HUSTL for your protection.")}>
          Show info toast
        </Button>
      </div>
    </div>
  )
}

export function StatesDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <EmptyState
        icon={<Inbox />}
        title="no tasks yet"
        body="couch won't fit in the uber? post it. you'll be first in the feed."
        action={<Button>Post a task</Button>}
      />
      <ErrorState action={<Button variant="secondary">try again</Button>} />
    </div>
  )
}

export function PopInDemo({ tasks }: { tasks: TaskCardData[] }) {
  const [key, setKey] = useState(0)
  return (
    <div className="flex flex-col gap-3">
      <Button variant="secondary" size="sm" className="self-start" onClick={() => setKey((k) => k + 1)}>
        <RotateCcw /> replay pop-in
      </Button>
      <div key={key} className="grid gap-3 md:grid-cols-2">
        {tasks.map((t, i) => (
          <PopIn key={t.id} index={i}>
            <TaskCard task={t} href="#cards" />
          </PopIn>
        ))}
      </div>
    </div>
  )
}

export function NavDemo() {
  return (
    <div className="grid gap-4 lg:grid-cols-[16rem_1fr]">
      <div className="hidden overflow-hidden rounded-card ring-1 ring-line lg:block">
        <SideNav preview campusName="University of Nevada, Reno" />
      </div>
      <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-card ring-1 ring-line">
        <div className="h-40 bg-surface/50 p-4 text-sm text-muted-foreground">390px mobile frame</div>
        <BottomNav preview unread={3} />
      </div>
    </div>
  )
}
