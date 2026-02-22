
import React from 'react';
import { Gift, Star, Trophy } from 'lucide-react';

const LoyaltyProgram: React.FC = () => {
  const currentPoints = 450;
  const nextRewardPoints = 500;
  const progressPercentage = (currentPoints / nextRewardPoints) * 100;

  const rewards = [
    { points: 100, discount: '50 KES off', description: 'Any service' },
    { points: 250, discount: '150 KES off', description: 'Orders above 500 KES' },
    { points: 500, discount: '300 KES off', description: 'Any service' },
    { points: 1000, discount: 'Free service', description: 'Up to 300 KES value' }
  ];

  return (
    <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Trophy className="h-6 w-6 mr-2" />
          <h3 className="text-lg font-semibold">Loyalty Points</h3>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{currentPoints}</p>
          <p className="text-sm opacity-90">points</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>Progress to next reward</span>
          <span>{currentPoints}/{nextRewardPoints} points</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="text-sm mt-2 opacity-90">
          {nextRewardPoints - currentPoints} points to your next reward!
        </p>
      </div>

      <div className="space-y-2">
        <h4 className="font-medium mb-2 flex items-center">
          <Gift className="h-4 w-4 mr-2" />
          Available Rewards
        </h4>
        {rewards.map((reward, index) => (
          <div 
            key={index}
            className={`bg-white/10 rounded-lg p-3 ${
              currentPoints >= reward.points ? 'bg-white/20 border border-white/30' : ''
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">{reward.discount}</p>
                <p className="text-xs opacity-75">{reward.description}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{reward.points} pts</p>
                {currentPoints >= reward.points && (
                  <button className="text-xs bg-white text-emerald-600 px-2 py-1 rounded mt-1">
                    Redeem
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoyaltyProgram;
