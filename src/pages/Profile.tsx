
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow 
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CreditCard, User as UserIcon, BarChart3 } from "lucide-react";
import Header from "@/components/Header";

const profileSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters" }),
  subscriptionTier: z.enum(["free", "pro", "enterprise"], {
    required_error: "Please select a subscription tier",
  }),
});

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

type ProfileFormValues = z.infer<typeof profileSchema>;

const Profile = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedPlan = queryParams.get('plan');
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(selectedPlan ? "subscription" : "profile");
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: session } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await supabase.auth.getSession();
      return data.session;
    },
  });

  const { data: userData, isLoading: isLoadingUserData } = useQuery({
    queryKey: ["user-profile", session?.user?.id],
    queryFn: async () => {
      if (!session?.user?.id) throw new Error("No user ID");
      
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", session.user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!session?.user?.id,
  });

  // Set form data after we get user data
  useEffect(() => {
    if (userData && !isLoadingUserData) {
      form.reset({
        fullName: userData.full_name || "",
        subscriptionTier: userData.subscription_tier as "free" | "pro" | "enterprise",
      });
      setIsLoading(false);
    }
  }, [userData, isLoadingUserData]);

  const { data: subscriptionTiers } = useQuery({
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

  const { data: subscriptionHistory } = useQuery({
    queryKey: ["subscription-history", session?.user?.id],
    queryFn: async () => {
      if (!session?.user?.id) throw new Error("No user ID");
      
      const { data, error } = await supabase
        .from("subscription_history")
        .select("*")
        .eq("user_id", session.user.id)
        .order("change_date", { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: !!session?.user?.id && activeTab === "subscription",
  });

  const { data: documentStats } = useQuery({
    queryKey: ["document-stats", session?.user?.id],
    queryFn: async () => {
      if (!session?.user?.id) throw new Error("No user ID");
      
      const { data, error } = await supabase
        .from("documents")
        .select("id, title, created_at, character_count")
        .eq("user_id", session.user.id);
      
      if (error) throw error;
      return data;
    },
    enabled: !!session?.user?.id && activeTab === "usage",
  });

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      subscriptionTier: "free",
    },
  });

  const updateProfile = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      if (!session?.user?.id) throw new Error("No user ID");
      
      // Update user profile
      const { error } = await supabase
        .from("users")
        .update({
          full_name: data.fullName,
        })
        .eq("id", session.user.id);

      if (error) throw error;
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
    },
  });

  const updateSubscription = useMutation({
    mutationFn: async (tier: string) => {
      if (!session?.user?.id) throw new Error("No user ID");
      
      // Record subscription change in history
      await supabase.from("subscription_history").insert({
        user_id: session.user.id,
        previous_tier: userData?.subscription_tier,
        new_tier: tier
      });

      // Update user subscription tier
      const { error } = await supabase
        .from("users")
        .update({ subscription_tier: tier })
        .eq("id", session.user.id);

      if (error) throw error;
      
      return tier;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      queryClient.invalidateQueries({ queryKey: ["subscription-history"] });
      toast({
        title: "Subscription updated",
        description: "Your subscription has been updated successfully.",
      });
    },
  });

  async function onSubmit(data: ProfileFormValues) {
    setIsSaving(true);
    try {
      // Update profile without changing subscription
      await updateProfile.mutateAsync({
        ...data,
        subscriptionTier: userData?.subscription_tier as "free" | "pro" | "enterprise",
      });
    } catch (error: any) {
      toast({
        title: "Update failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleChangePlan(tier: string) {
    if (tier === userData?.subscription_tier) return;
    
    try {
      await updateSubscription.mutateAsync(tier);
      
      // Update form
      form.setValue("subscriptionTier", tier as "free" | "pro" | "enterprise");
    } catch (error: any) {
      toast({
        title: "Subscription update failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      toast({
        title: "Sign out failed",
        description: error.message,
        variant: "destructive",
      });
    }
  }

  // Handle auto-selection of subscription tab when plan is specified in URL
  useEffect(() => {
    if (selectedPlan && subscriptionTiers) {
      setActiveTab("subscription");
    }
  }, [selectedPlan, subscriptionTiers]);

  if (isLoading || isLoadingUserData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-authormark-blue-700" />
      </div>
    );
  }

  const formatLimit = (value: number | null) => {
    if (value === null || value >= 9999999) return "Unlimited";
    return value.toLocaleString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCurrentTierInfo = () => {
    if (!userData || !subscriptionTiers) return null;
    return subscriptionTiers.find(tier => tier.tier === userData.subscription_tier);
  };

  const currentTier = getCurrentTierInfo();

  return (
    <>
      <Header />
      <div className="container max-w-4xl py-10">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <UserIcon className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="subscription" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Subscription
            </TabsTrigger>
            <TabsTrigger value="usage" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Usage
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
                <CardDescription>
                  Update your personal information
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userData && (
                  <div className="space-y-6">
                    <div className="grid gap-6">
                      <div>
                        <h3 className="text-lg font-medium">Account Information</h3>
                        <p className="text-sm text-muted-foreground">
                          Email: {session?.user?.email}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          API Key: {userData.api_key}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Usage Count: {userData.usage_count}
                        </p>
                      </div>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                          <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Jane Doe" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <Button 
                            type="submit" 
                            className="gradient-bg hover:bg-authormark-blue-800"
                            disabled={isSaving}
                          >
                            {isSaving ? "Saving..." : "Save Changes"}
                          </Button>
                        </form>
                      </Form>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => navigate("/")}>
                  Back to Dashboard
                </Button>
                <Button variant="destructive" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="subscription">
            <Card>
              <CardHeader>
                <CardTitle>Subscription Management</CardTitle>
                <CardDescription>
                  Manage your subscription plan and payment methods
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Current Plan</h3>
                    
                    {currentTier && (
                      <Card className="bg-gray-50">
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span>{currentTier.tier.charAt(0).toUpperCase() + currentTier.tier.slice(1)} Plan</span>
                            {currentTier.price_monthly > 0 && (
                              <span className="text-lg font-normal">${currentTier.price_monthly}/month</span>
                            )}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <p className="text-sm font-medium">Documents</p>
                                <p className="text-2xl font-bold">{formatLimit(currentTier.max_documents)}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium">Characters per Document</p>
                                <p className="text-2xl font-bold">{formatLimit(currentTier.max_characters_per_document)}</p>
                              </div>
                            </div>
                            <div className="pt-3 border-t">
                              <p className="text-sm font-medium mb-2">Features:</p>
                              <ul className="space-y-1">
                                {currentTier.features.map((feature, idx) => (
                                  <li key={idx} className="text-sm flex items-center gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-authormark-blue-700"></div>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">Available Plans</h3>
                    <div className="grid gap-4 md:grid-cols-3">
                      {subscriptionTiers?.map((tier) => (
                        <Card key={tier.id} className={tier.tier === userData?.subscription_tier ? "border-blue-500" : ""}>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg">{tier.tier.charAt(0).toUpperCase() + tier.tier.slice(1)}</CardTitle>
                            <p className="text-sm">${tier.price_monthly}/month</p>
                          </CardHeader>
                          <CardContent className="pb-3">
                            <p className="text-xs text-muted-foreground h-10">{tier.description}</p>
                          </CardContent>
                          <CardFooter>
                            <Button 
                              variant={tier.tier === userData?.subscription_tier ? "outline" : "default"}
                              size="sm"
                              disabled={tier.tier === userData?.subscription_tier || updateSubscription.isPending}
                              onClick={() => handleChangePlan(tier.tier)}
                              className="w-full"
                            >
                              {tier.tier === userData?.subscription_tier 
                                ? "Current Plan" 
                                : updateSubscription.isPending 
                                  ? "Changing..." 
                                  : "Switch Plan"}
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {subscriptionHistory && subscriptionHistory.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-3">Subscription History</h3>
                      <div className="border rounded-md overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Date</TableHead>
                              <TableHead>From Plan</TableHead>
                              <TableHead>To Plan</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {subscriptionHistory.map((item) => (
                              <TableRow key={item.id}>
                                <TableCell>{formatDate(item.change_date)}</TableCell>
                                <TableCell>{item.previous_tier ? item.previous_tier.charAt(0).toUpperCase() + item.previous_tier.slice(1) : 'N/A'}</TableCell>
                                <TableCell>{item.new_tier.charAt(0).toUpperCase() + item.new_tier.slice(1)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" onClick={() => navigate("/pricing")} className="w-full">
                  View Full Pricing Details
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="usage">
            <Card>
              <CardHeader>
                <CardTitle>Usage Statistics</CardTitle>
                <CardDescription>
                  Track your document and character usage
                </CardDescription>
              </CardHeader>
              <CardContent>
                {currentTier && documentStats && (
                  <div className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Document Count</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-col items-center">
                            <div className="text-4xl font-bold">{documentStats.length}</div>
                            <div className="text-sm text-muted-foreground">
                              of {formatLimit(currentTier.max_documents)} documents
                            </div>
                            {currentTier.max_documents && (
                              <div className="w-full mt-4">
                                <div className="h-2 w-full bg-gray-100 rounded-full">
                                  <div 
                                    className="h-full bg-blue-500 rounded-full"
                                    style={{ 
                                      width: `${Math.min(100, (documentStats.length / currentTier.max_documents) * 100)}%` 
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Character Usage</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <p className="text-sm">Character limit per document: {formatLimit(currentTier.max_characters_per_document)}</p>
                            
                            {documentStats.length > 0 ? (
                              <div>
                                <p className="text-sm font-medium mb-2">Top documents by character count:</p>
                                <ul className="space-y-2">
                                  {[...documentStats]
                                    .sort((a, b) => (b.character_count || 0) - (a.character_count || 0))
                                    .slice(0, 3)
                                    .map(doc => (
                                      <li key={doc.id} className="flex justify-between items-center text-sm">
                                        <span className="truncate max-w-[200px]">{doc.title}</span>
                                        <span>{doc.character_count?.toLocaleString() || 0} chars</span>
                                      </li>
                                    ))
                                  }
                                </ul>
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">No documents yet</p>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {documentStats.length > 0 && (
                      <div>
                        <h3 className="text-lg font-medium mb-3">Recent Activity</h3>
                        <div className="border rounded-md overflow-hidden">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Document</TableHead>
                                <TableHead>Created</TableHead>
                                <TableHead>Character Count</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {documentStats.slice(0, 5).map((doc) => (
                                <TableRow key={doc.id}>
                                  <TableCell className="font-medium">{doc.title}</TableCell>
                                  <TableCell>{formatDate(doc.created_at)}</TableCell>
                                  <TableCell>{doc.character_count?.toLocaleString() || 0}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-end">
                {currentTier && currentTier.tier !== 'enterprise' && (
                  <Button onClick={() => navigate("/pricing")}>
                    Upgrade Plan
                  </Button>
                )}
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default Profile;
