import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  CreditCard,
  HeartHandshake,
  Landmark,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import {
  DONATE_MIN_USD,
  DONATE_PRESET_AMOUNTS,
  type DonateTierId,
  donationReferenceLine,
  getBankTransferDetails,
  getPaypalMeUrl,
  getStripeDonateUrl,
  parseAmountParam,
  parseTierParam,
  TIER_SUGGESTED_AMOUNTS,
  wireInstructionsMailto,
} from "@/lib/donate";
import { contactDetails } from "@/lib/site";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3;
type PayMethod = "paypal" | "stripe" | "bank";

function useDonateSearchParams() {
  const [loc] = useLocation();
  return useMemo(() => {
    const params = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : ""
    );
    return {
      tier: parseTierParam(params.get("tier")),
      amount: parseAmountParam(params.get("amount")),
    };
  }, [loc]);
}

function initialAmount(tier: DonateTierId | null, amount: number | null): number {
  if (amount !== null) return amount;
  if (tier) return TIER_SUGGESTED_AMOUNTS[tier];
  return 50;
}

export default function DonatePage() {
  const { tier, amount: urlAmount } = useDonateSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [amountInput, setAmountInput] = useState(() =>
    String(initialAmount(tier, urlAmount))
  );
  const [selectedPreset, setSelectedPreset] = useState<number | "custom" | null>(
    () => {
      const init = initialAmount(tier, urlAmount);
      const match = DONATE_PRESET_AMOUNTS.find((a) => a === init);
      return match ?? "custom";
    }
  );
  const [method, setMethod] = useState<PayMethod | null>(null);

  const hasPaypal = Boolean(import.meta.env.VITE_PAYPAL_ME_USERNAME?.trim());
  const stripeUrl = useMemo(() => getStripeDonateUrl(), []);
  const bankDetails = useMemo(() => getBankTransferDetails(), []);
  const hasOnline = hasPaypal || Boolean(stripeUrl);

  useEffect(() => {
    const init = initialAmount(tier, urlAmount);
    setAmountInput(String(init));
    const match = DONATE_PRESET_AMOUNTS.find((a) => a === init);
    setSelectedPreset(match ?? "custom");
  }, [tier, urlAmount]);

  const amountUsd = useMemo(() => {
    const n = Number.parseFloat(amountInput.replace(/,/g, ""));
    if (!Number.isFinite(n)) return NaN;
    return Math.round(n * 100) / 100;
  }, [amountInput]);

  const amountValid =
    Number.isFinite(amountUsd) && amountUsd >= DONATE_MIN_USD;

  const paypalUrl = amountValid ? getPaypalMeUrl(amountUsd) : null;

  const progressValue = step === 1 ? 33 : step === 2 ? 66 : 100;

  const copyText = useCallback(async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Copied", description: `${label} copied to clipboard.` });
    } catch {
      toast({
        title: "Copy failed",
        description: "Select the text and copy manually.",
        variant: "destructive",
      });
    }
  }, []);

  const goNext = () => {
    if (step === 1 && !amountValid) {
      toast({
        title: "Check amount",
        description: `Enter at least $${DONATE_MIN_USD} USD.`,
        variant: "destructive",
      });
      return;
    }
    if (step === 2) {
      if (!method) {
        toast({
          title: "Choose a method",
          description: "Select how you would like to give.",
          variant: "destructive",
        });
        return;
      }
      if (method === "paypal" && !paypalUrl) {
        toast({
          title: "PayPal unavailable",
          description: "Configure VITE_PAYPAL_ME_USERNAME or pick another method.",
          variant: "destructive",
        });
        return;
      }
      if (method === "stripe" && !stripeUrl) {
        toast({
          title: "Card checkout unavailable",
          description: "Configure VITE_DONATE_STRIPE_URL or pick another method.",
          variant: "destructive",
        });
        return;
      }
    }
    setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  };

  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const openCheckout = () => {
    if (method === "paypal" && paypalUrl) {
      window.open(paypalUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (method === "stripe" && stripeUrl) {
      window.open(stripeUrl, "_blank", "noopener,noreferrer");
    }
  };

  const tierLabel =
    tier === "seed"
      ? "Seed donor track"
      : tier === "growth"
        ? "Growth donor track"
        : tier === "network"
          ? "Network partner track"
          : null;

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      <main className="mx-auto max-w-lg px-4 pb-24 pt-28 sm:px-6 lg:max-w-xl lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            href="/get-involved"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All ways to help
          </Link>

          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Donate
              </h1>
              <p className="text-sm text-muted-foreground">
                Fuel routes, maintenance, and more farmer trips.
              </p>
            </div>
          </div>

          <div className="mb-8 space-y-2">
            <div className="flex justify-between text-xs font-medium text-muted-foreground">
              <span className={step >= 1 ? "text-foreground" : ""}>Amount</span>
              <span className={step >= 2 ? "text-foreground" : ""}>Payment</span>
              <span className={step >= 3 ? "text-foreground" : ""}>Done</span>
            </div>
            <Progress value={progressValue} className="h-1.5" />
          </div>

          {tierLabel && step === 1 && (
            <p className="mb-6 rounded-2xl border border-border/60 bg-secondary/80 px-4 py-3 text-sm text-muted-foreground">
              You opened this from the <span className="font-semibold text-foreground">{tierLabel}</span>
              . Adjust the amount anytime.
            </p>
          )}

          {step === 1 && (
            <section className="space-y-6">
              <div>
                <Label className="mb-3 block text-base">Choose an amount (USD)</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {DONATE_PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setSelectedPreset(preset);
                        setAmountInput(String(preset));
                      }}
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors",
                        selectedPreset === preset
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border/60 bg-card hover:border-border"
                      )}
                    >
                      ${preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedPreset("custom")}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors sm:col-span-1",
                      selectedPreset === "custom"
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border/60 bg-card hover:border-border"
                    )}
                  >
                    Custom
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="donate-amount" className="mb-2 block">
                  {selectedPreset === "custom" ? "Your amount" : "Amount"}
                </Label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <input
                    id="donate-amount"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={amountInput}
                    onChange={(e) => {
                      setSelectedPreset("custom");
                      setAmountInput(e.target.value);
                    }}
                    className="w-full rounded-2xl border border-border bg-background py-3 pl-8 pr-4 text-lg font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Minimum ${DONATE_MIN_USD} USD. Large gifts may qualify for named
                  vehicle dedication — we will follow up by email.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="accent" className="w-full sm:w-auto" onClick={goNext}>
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-6">
              <p className="text-sm text-muted-foreground">
                Giving{" "}
                <span className="font-semibold text-foreground">
                  ${amountValid ? amountUsd.toFixed(2) : "—"}
                </span>
                . How would you like to pay?
              </p>

              <div className="grid gap-3">
                {hasPaypal && (
                  <button
                    type="button"
                    onClick={() => setMethod("paypal")}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors",
                      method === "paypal"
                        ? "border-accent bg-accent/15 ring-2 ring-accent/40"
                        : "border-border/60 bg-card hover:border-border"
                    )}
                  >
                    <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">PayPal</p>
                      <p className="text-sm text-muted-foreground">
                        Secure checkout in a new tab. Amount: $
                        {amountValid ? amountUsd.toFixed(2) : "—"}.
                      </p>
                    </div>
                    {method === "paypal" && (
                      <Check className="ml-auto h-5 w-5 shrink-0 text-accent" />
                    )}
                  </button>
                )}

                {stripeUrl && (
                  <button
                    type="button"
                    onClick={() => setMethod("stripe")}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors",
                      method === "stripe"
                        ? "border-accent bg-accent/15 ring-2 ring-accent/40"
                        : "border-border/60 bg-card hover:border-border"
                    )}
                  >
                    <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">Card</p>
                      <p className="text-sm text-muted-foreground">
                        Stripe-hosted checkout. If your link uses a fixed amount, you can
                        adjust on the next page when your provider allows it.
                      </p>
                    </div>
                    {method === "stripe" && (
                      <Check className="ml-auto h-5 w-5 shrink-0 text-accent" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setMethod("bank")}
                  className={cn(
                    "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors",
                    method === "bank"
                      ? "border-accent bg-accent/15 ring-2 ring-accent/40"
                      : "border-border/60 bg-card hover:border-border"
                  )}
                >
                  <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">Bank transfer</p>
                    <p className="text-sm text-muted-foreground">
                      {bankDetails
                        ? "Wire or local transfer using the details on the next step."
                        : "Request official wire instructions by email."}
                    </p>
                  </div>
                  {method === "bank" && (
                    <Check className="ml-auto h-5 w-5 shrink-0 text-accent" />
                  )}
                </button>
              </div>

              {!hasOnline && (
                <p className="rounded-2xl border border-dashed border-border/80 bg-secondary/50 px-4 py-3 text-sm text-muted-foreground">
                  Online checkout is not configured yet. Set{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    VITE_PAYPAL_ME_USERNAME
                  </code>{" "}
                  and/or{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    VITE_DONATE_STRIPE_URL
                  </code>{" "}
                  in{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">.env</code>.
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="outline" onClick={goBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button type="button" variant="accent" onClick={goNext}>
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </section>
          )}

          {step === 3 && method && amountValid && (
            <section className="space-y-6">
              <div className="rounded-2xl border border-accent/40 bg-accent/10 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="font-display text-xl font-bold">Thank you</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your support keeps vehicles on the road for farmers who need
                  reliable transport.
                </p>
              </div>

              {(method === "paypal" || method === "stripe") && (
                <div className="space-y-4 rounded-2xl border border-border/60 bg-card p-6">
                  <p className="text-sm text-muted-foreground">
                    Complete your {method === "paypal" ? "PayPal" : "card"} payment in
                    the secure window. You will receive confirmation from the payment
                    provider.
                  </p>
                  <Button type="button" variant="accent" className="w-full" onClick={openCheckout}>
                    {method === "paypal" ? "Open PayPal" : "Open checkout"}
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                  {method === "paypal" && paypalUrl && (
                    <p className="break-all text-center text-xs text-muted-foreground">
                      {paypalUrl}
                    </p>
                  )}
                </div>
              )}

              {method === "bank" && bankDetails && (
                <div className="space-y-4 rounded-2xl border border-border/60 bg-card p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Building2 className="h-4 w-4" />
                    Wire instructions
                  </div>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Bank</dt>
                      <dd className="text-right font-medium">{bankDetails.bankName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Account name</dt>
                      <dd className="text-right font-medium">{bankDetails.accountName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Account number</dt>
                      <dd className="font-mono text-right font-medium">
                        {bankDetails.accountNumber}
                      </dd>
                    </div>
                    {bankDetails.branch && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted-foreground">Branch</dt>
                        <dd className="text-right font-medium">{bankDetails.branch}</dd>
                      </div>
                    )}
                    {bankDetails.swift && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted-foreground">SWIFT</dt>
                        <dd className="font-mono text-right font-medium">{bankDetails.swift}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="rounded-xl bg-secondary/80 px-4 py-3">
                    <p className="text-xs font-medium text-muted-foreground">Reference</p>
                    <p className="mt-1 font-mono text-sm font-semibold">
                      {donationReferenceLine(amountUsd)}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-3 w-full"
                      onClick={() =>
                        void copyText("Reference", donationReferenceLine(amountUsd))
                      }
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy reference
                    </Button>
                  </div>
                </div>
              )}

              {method === "bank" && !bankDetails && (
                <div className="rounded-2xl border border-border/60 bg-card p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    We will send you official account details by email. Tap below to
                    open a pre-filled message with your amount.
                  </p>
                  <Button type="button" variant="accent" className="mt-4 w-full" asChild>
                    <a href={wireInstructionsMailto(amountUsd)}>Email wire instructions</a>
                  </Button>
                  <p className="mt-3 text-xs text-muted-foreground">{contactDetails.email}</p>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="button" variant="outline" className="flex-1" onClick={goBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button type="button" variant="default" className="flex-1" asChild>
                  <Link href="/impact">See impact</Link>
                </Button>
              </div>
            </section>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
