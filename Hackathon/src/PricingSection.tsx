import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight, Zap, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PricingSection() {
  const pricingFeatures = [
    "Pay only for scenarios you run",
    "Pay only for reports you generate", 
    "No monthly subscription fees",
    "Transparent, predictable costs",
    "Scale up or down anytime",
    "Perfect for any budget size"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 text-sm font-medium text-green-700 mb-6">
            <CreditCard className="w-4 h-4" />
            Pricing
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Flexprice </span>
            Model
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            No hidden fees, no monthly commitments. Pay only for the value you get.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
            
            <CardHeader className="text-center pb-8 relative z-10">
              <div className="flex justify-center mb-4">
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 text-lg">
                  <Zap className="w-5 h-5 mr-2" />
                  Flexprice Model
                </Badge>
              </div>
              <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Pay As You Go
              </CardTitle>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Perfect for startups, students, and small businesses who want flexibility without breaking the bank.
              </p>
            </CardHeader>
            
            <CardContent className="px-8 pb-12 relative z-10">
              {/* Pricing options */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                  <div className="text-3xl font-bold text-blue-600 mb-2">₹10</div>
                  <p className="text-gray-700 font-medium">Per Scenario</p>
                  <p className="text-sm text-gray-600 mt-2">Run unlimited simulations within one scenario</p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="text-3xl font-bold text-purple-600 mb-2">₹25</div>
                  <p className="text-gray-700 font-medium">Per Report</p>
                  <p className="text-sm text-gray-600 mt-2">Professional, shareable reports for your team</p>
                </div>
              </div>

              {/* Features */}
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {pricingFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <p className="text-gray-700">{feature}</p>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/simulate">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Start Simulating
                    <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </Link>
                <Link to="/simulate">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-2 border-gray-300 hover:border-blue-400 px-12 py-4 text-xl font-semibold rounded-xl transition-all duration-300"
                  >
                    Try CFO Helper Free
                  </Button>
                </Link>
              </div>

              {/* Trust message */}
              <div className="text-center mt-8">
                <p className="text-sm text-gray-500">
                  No credit card required to start • Cancel anytime • 100% satisfaction guaranteed
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Final CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-2xl p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Take Control of Your Budget?
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join hundreds of founders, organizers, and business owners who've transformed their financial decision-making with CFO Helper.
            </p>
            <Link to="/simulate">
              <Button 
                size="lg" 
                className="bg-white text-gray-900 hover:bg-gray-100 px-12 py-4 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Started Now
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}