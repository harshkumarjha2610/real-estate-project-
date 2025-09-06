'use client';

import { useState, useEffect } from 'react';
import { Copy, Check, Gift, Users, Star, Trophy, Share2, Smartphone, Mail, MessageCircle } from 'lucide-react';

export default function ReferPage() {
  const [copied, setCopied] = useState(false);
  const [referralCode, setReferralCode] = useState('BIDESTATE2025');
  const [referralLink, setReferralLink] = useState('https://bidestate.com/join?ref=BIDESTATE2025');
  const [shareMethod, setShareMethod] = useState('');

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const shareViaWhatsApp = () => {
    const message = `🏠 Join Bidestate - India's #1 Real Estate Platform! Get properties worth CRORES for just ₹100! Use my referral code: ${referralCode} and get exclusive benefits. ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const shareViaSMS = () => {
    const message = `Join Bidestate with my referral code ${referralCode} and get exclusive benefits! ${referralLink}`;
    window.open(`sms:?body=${encodeURIComponent(message)}`, '_blank');
  };

  const shareViaEmail = () => {
    const subject = 'Join Bidestate - Exclusive Referral Invitation';
    const body = `Hi there!\n\nI'm excited to invite you to join Bidestate - India's premier real estate platform where you can buy, sell, rent, and auction properties for just ₹100!\n\nUse my referral code: ${referralCode}\nJoin here: ${referralLink}\n\nYou'll get exclusive benefits and I'll earn rewards too. It's a win-win!\n\nBest regards`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  };

  const rewards = [
    {
      icon: '💰',
      title: '₹500 Cash Reward',
      description: 'For every successful referral',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: '🎁',
      title: 'Bonus Credits',
      description: '₹200 platform credits for both',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: '🏆',
      title: 'VIP Status',
      description: 'Priority access to auctions',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: '🎯',
      title: 'Lucky Draw Entry',
      description: 'Extra entries in Sunday draws',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const steps = [
    {
      step: '1',
      title: 'Share Your Code',
      description: 'Send your unique referral code to friends and family',
      icon: '📤'
    },
    {
      step: '2',
      title: 'Friend Joins',
      description: 'They sign up using your referral code',
      icon: '👥'
    },
    {
      step: '3',
      title: 'Both Get Rewards',
      description: 'You earn rewards, they get exclusive benefits',
      icon: '🎉'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-32 h-32 border border-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.8}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
            <Gift className="h-5 w-5 mr-2" />
            <span className="text-sm font-medium">Bidestate Referral Program</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Refer Friends &<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Earn Rewards</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Share Bidestate with your network and earn amazing rewards for every successful referral!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
              <Users className="h-5 w-5 mr-2" />
              <span>2000+ Happy Referrers</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
              <Trophy className="h-5 w-5 mr-2" />
              <span>₹50L+ Rewards Paid</span>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Code Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Your Referral Details</h2>
            <p className="text-xl text-gray-600">Share these with your friends to start earning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Referral Code Card */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Copy className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Referral Code</h3>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <span className="text-2xl font-bold text-green-600 tracking-wider">{referralCode}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(referralCode, 'code')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  {copied ? <Check className="h-5 w-5 mr-2" /> : <Copy className="h-5 w-5 mr-2" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
            </div>

            {/* Referral Link Card */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Share2 className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Referral Link</h3>
                <div className="bg-gray-50 rounded-lg p-4 mb-4 text-sm">
                  <span className="text-blue-600 break-all">{referralLink}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(referralLink, 'link')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  {copied ? <Check className="h-5 w-5 mr-2" /> : <Copy className="h-5 w-5 mr-2" />}
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>

          {/* Share Options */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Quick Share Options</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <button
                onClick={shareViaWhatsApp}
                className="flex flex-col items-center p-6 rounded-2xl border-2 border-green-200 hover:border-green-400 hover:bg-green-50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-3">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900">WhatsApp</span>
                <span className="text-sm text-gray-600 mt-1">Share instantly</span>
              </button>

              <button
                onClick={shareViaSMS}
                className="flex flex-col items-center p-6 rounded-2xl border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-3">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900">SMS</span>
                <span className="text-sm text-gray-600 mt-1">Text message</span>
              </button>

              <button
                onClick={shareViaEmail}
                className="flex flex-col items-center p-6 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-3">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900">Email</span>
                <span className="text-sm text-gray-600 mt-1">Professional</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Amazing Rewards Await</h2>
            <p className="text-xl text-gray-600">Here's what you and your friends will earn</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rewards.map((reward, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`inline-flex p-3 rounded-lg ${reward.bgColor} mb-4`}>
                  <span className="text-2xl">{reward.icon}</span>
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${reward.color}`}>{reward.title}</h3>
                <p className="text-gray-600 text-sm">{reward.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple steps to start earning rewards</p>
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                  {step.step}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center mb-2">
                    <span className="text-3xl mr-4">{step.icon}</span>
                    <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Terms & Conditions</h3>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start">
                <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <p>Referral rewards are credited within 48 hours of successful registration</p>
              </div>
              <div className="flex items-start">
                <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <p>Both referrer and referee must complete verification to be eligible</p>
              </div>
              <div className="flex items-start">
                <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <p>Minimum withdrawal amount is ₹500 for cash rewards</p>
              </div>
              <div className="flex items-start">
                <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <p>Referral program subject to change. Current offer valid till Dec 31, 2025</p>
              </div>
              <div className="flex items-start">
                <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <p>Self-referrals and fake accounts are strictly prohibited</p>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">Need Help?</h4>
              <p className="text-green-700 text-sm">Contact our support team at <a href="mailto:support@bidestate.com" className="font-semibold underline">support@bidestate.com</a> or call +91 8920669639</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Start Earning Today!</h2>
          <p className="text-xl mb-8 opacity-90">Share your referral code and watch your rewards grow</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => copyToClipboard(referralCode, 'code')}
              className="bg-white text-green-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              {copied ? '✓ Code Copied!' : '📋 Copy Referral Code'}
            </button>
            <button
              onClick={shareViaWhatsApp}
              className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              📱 Share on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
