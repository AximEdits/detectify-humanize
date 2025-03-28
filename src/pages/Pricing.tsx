
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";

interface SubscriptionTier {
  id: string;
  tier: string;
  max_documents: number | null;
  max_characters_per_document: number | null;
  price_monthly: number;
  description: string;
  features: string[];
  is_recommended: boolean;
}

const Pricing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<Record<string, boolean>>({});

  const { data: subscriptionTiers, isLoading: isLoadingTiers } = useQuery({
    queryKey: ["subscription-tiers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subscription_limits")
        .select("*")
        .order("price_monthly", { ascending: true });

      if (error) throw error;
      
      return data.map(tier => ({
        ...tier,
        features: tier.features as string[]
      })) as SubscriptionTier[];
    }
  });

  const { data: currentUserData } = useQuery({
    queryKey: ["user-profile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const handleSelectPlan = async (tier: string) => {
    if (!user) {
      navigate("/auth");
      return;
    }

    setIsLoading(prev => ({ ...prev, [tier]: true }));

    try {
      // For free plan, directly update subscription
      if (tier === "free") {
        await updateSubscription(tier);
        return;
      }

      // For paid plans, redirect to profile to manage payment
      navigate(`/profile?plan=${tier}`);
    } catch (error: any) {
      toast({
        title: "Error selecting plan",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(prev => ({ ...prev, [tier]: false }));
    }
  };

  const updateSubscription = async (tier: string) => {
    if (!user) return;

    try {
      // Record subscription change in history
      await supabase.from("subscription_history").insert({
        user_id: user.id,
        previous_tier: currentUserData?.subscription_tier,
        new_tier: tier
      });

      // Update user subscription tier
      const { error } = await supabase
        .from("users")
        .update({ subscription_tier: tier })
        .eq("id", user.id);

      if (error) throw error;

      toast({
        title: "Subscription updated",
        description: `Your subscription has been updated to ${tier}.`,
      });

      // Navigate to profile
      navigate("/profile");
    } catch (error: any) {
      toast({
        title: "Error updating subscription",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Function to format prices with dollar sign
  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return `$${price}/month`;
  };

  // Function to format feature limits
  const formatLimit = (tier: SubscriptionTier, type: "documents" | "characters") => {
    if (type === "documents") {
      return tier.max_documents === null || tier.max_documents >= 9999999
        ? "Unlimited"
        : `${tier.max_documents}`;
    } else {
      return tier.max_characters_per_document === null || tier.max_characters_per_document >= 9999999
        ? "Unlimited"
        : `${tier.max_characters_per_document.toLocaleString()}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      <div className="container max-w-6xl py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Choose the Right Plan for Your Needs
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Select a subscription plan that works best for you and your workflow.
          </p>
        </div>

        {isLoadingTiers ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="h-40 bg-gray-100" />
                <CardContent className="h-60 bg-gray-50" />
                <CardFooter className="h-20 bg-gray-100" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {subscriptionTiers?.map((tier) => (
              <Card 
                key={tier.id}
                className={`relative border-2 ${
                  tier.is_recommended 
                    ? "border-blue-500 shadow-lg" 
                    : "border-gray-200"
                }`}
              >
                {tier.is_recommended && (
                  <Badge className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 bg-blue-500">
                    Recommended
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{tier.tier.charAt(0).toUpperCase() + tier.tier.slice(1)}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">{formatPrice(tier.price_monthly)}</span>
                  </div>
                  <CardDescription className="mt-2">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium mb-2">Key Features:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <Check className="h-5 w-5 text-green-500" />
                          <span>{formatLimit(tier, "documents")} documents</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="h-5 w-5 text-green-500" />
                          <span>{formatLimit(tier, "characters")} characters per document</span>
                        </li>
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={() => handleSelectPlan(tier.tier)}
                    className="w-full"
                    variant={tier.is_recommended ? "default" : "outline"}
                    disabled={isLoading[tier.tier] || currentUserData?.subscription_tier === tier.tier}
                  >
                    {isLoading[tier.tier] 
                      ? "Processing..." 
                      : currentUserData?.subscription_tier === tier.tier 
                        ? "Current Plan" 
                        : `Select ${tier.tier.charAt(0).toUpperCase() + tier.tier.slice(1)} Plan`}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Pricing;
