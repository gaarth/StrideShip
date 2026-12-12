"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowUpRight, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DemoForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [role, setRole] = useState("freight-forwarder");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          firm: fd.get("firm"),
          role,
          website: fd.get("website"),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setState("ok");
        setMsg("Received. We will reply within one working day with a calendar slot.");
      } else {
        setState("err");
        setMsg(data.error || "Something went wrong.");
      }
    } catch {
      setState("err");
      setMsg("Network error. Try again or use the calendar link.");
    }
  }

  return (
    <Card className="demo-form overflow-visible bg-transparent p-0 ring-0 shadow-none">
      <CardContent className="p-0">
        <form onSubmit={onSubmit} noValidate={false}>
          <FieldGroup className="gap-4">
            <Field>
              <FieldLabel htmlFor="demo-name" className="text-sm font-medium text-[#454940]">Full name</FieldLabel>
              <Input id="demo-name" name="name" required maxLength={120} autoComplete="name" />
            </Field>
            <Field>
              <FieldLabel
                htmlFor="demo-email"
                className="text-sm font-medium text-[#454940]"
              >
                Work email
              </FieldLabel>
              <Input
                id="demo-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@yourfirm.in"
                className="h-11 rounded-lg border-[#d4d6cd] bg-[#fff] px-3.5 text-[0.95rem] text-[#0e1a24] placeholder:text-[#66727d]/60 focus-visible:border-[#0d0d0d] focus-visible:ring-[#0d0d0d]/15"
              />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel
                  htmlFor="demo-firm"
                  className="text-sm font-medium text-[#454940]"
                >
                  Firm name (optional)
                </FieldLabel>
                <Input
                  id="demo-firm"
                  name="firm"
                  type="text"
                  placeholder="e.g. Bharat Freight Lines"
                  className="h-11 rounded-lg border-[#d4d6cd] bg-[#fff] px-3.5 text-[0.95rem] text-[#0e1a24] placeholder:text-[#66727d]/60 focus-visible:border-[#0d0d0d] focus-visible:ring-[#0d0d0d]/15"
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor="demo-role"
                  className="text-sm font-medium text-[#454940]"
                >
                  Primary desk
                </FieldLabel>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger
                    id="demo-role"
                    className="h-11 w-full rounded-lg border-[#d4d6cd] bg-[#fff] px-3.5 text-[0.92rem] text-[#0e1a24] focus-visible:border-[#0d0d0d] focus-visible:ring-[#0d0d0d]/15"
                  >
                    <SelectValue placeholder="Select desk" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-[#0e1a24] border-[#d4d6cd]">
                    <SelectItem value="freight-forwarder">Freight Forwarder</SelectItem>
                    <SelectItem value="customs-broker">Customs Broker (CHA)</SelectItem>
                    <SelectItem value="nvocc">NVOCC Operator</SelectItem>
                    <SelectItem value="exporter-importer">Exporter / Importer</SelectItem>
                    <SelectItem value="consolidator">LCL / Air Consolidator</SelectItem>
                    <SelectItem value="ops-finance">Ops &amp; Trade Finance</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="demo-site">Website</label>
              <input id="demo-site" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <Button
              type="submit"
              disabled={state === "sending" || state === "ok"}
              className="route-cta mt-1 h-12 w-full rounded-xl text-[0.95rem] font-semibold"
            >
              {state === "sending" ? (
                <>
                  <Loader2 data-icon="inline-start" className="size-4 animate-spin" />
                  <span>Sending…</span>
                </>
              ) : state === "ok" ? (
                <>
                  <CheckCircle2 data-icon="inline-start" className="size-4" />
                  <span>Request received</span>
                </>
              ) : (
                <>
                  <span>Request a demo</span>
                  <ArrowUpRight data-icon="inline-end" className="size-4" />
                </>
              )}
            </Button>

            {state === "ok" && (
              <Alert className="border-emerald-200 bg-emerald-50 text-emerald-900">
                <CheckCircle2 className="size-4 text-emerald-700" />
                <AlertTitle>Sent</AlertTitle>
                <AlertDescription className="text-emerald-800">{msg}</AlertDescription>
              </Alert>
            )}

            {state === "err" && (
              <Alert variant="destructive" className="border-red-200 bg-red-50 text-red-900">
                <AlertCircle className="size-4 text-red-700" />
                <AlertTitle>Could not submit</AlertTitle>
                <AlertDescription className="text-red-800">{msg}</AlertDescription>
              </Alert>
            )}

            <p className="route-note">We’ll use your email to follow up on this request.</p>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
