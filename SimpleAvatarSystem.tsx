import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User, Palette, Shirt, Eye } from 'lucide-react';

export interface SimpleAvatarConfig {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'non-binary';
  skinTone: string;
  hairColor: string;
  eyeColor: string;
  outfit: string;
}

export function SimpleAvatarSystem() {
  const [currentAvatar, setCurrentAvatar] = useState<SimpleAvatarConfig>({
    id: 'default',
    name: 'Player',
    gender: 'male',
    skinTone: '#F4C2A1',
    hairColor: '#8B4513',
    eyeColor: '#4A90E2',
    outfit: 'business-casual'
  });

  const skinTones = ['#F4C2A1', '#E8B887', '#D4A574', '#C8956D', '#A67C52', '#8B4513'];
  const hairColors = ['#000000', '#8B4513', '#D2691E', '#FFD700', '#FF6347', '#9932CC'];
  const eyeColors = ['#4A90E2', '#228B22', '#8B4513', '#32CD32', '#9932CC', '#FF1493'];
  const outfits = ['business-casual', 'formal', 'uniform', 'casual'];

  const updateAvatar = (field: keyof SimpleAvatarConfig, value: string) => {
    setCurrentAvatar(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <User className="w-5 h-5 text-purple-400" />
            Avatar Customization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar Preview */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div 
                className="w-32 h-32 rounded-full border-4 border-purple-400/50 flex items-center justify-center text-6xl"
                style={{ backgroundColor: currentAvatar.skinTone }}
              >
                👤
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-purple-600 text-white">
                  {currentAvatar.name}
                </Badge>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skin Tone */}
            <div>
              <h4 className="text-white mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Skin Tone
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {skinTones.map((tone) => (
                  <Button
                    key={tone}
                    onClick={() => updateAvatar('skinTone', tone)}
                    className={`h-8 w-full border-2 ${
                      currentAvatar.skinTone === tone 
                        ? 'border-purple-400 ring-2 ring-purple-400/50' 
                        : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: tone }}
                  />
                ))}
              </div>
            </div>

            {/* Hair Color */}
            <div>
              <h4 className="text-white mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Hair Color
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {hairColors.map((color) => (
                  <Button
                    key={color}
                    onClick={() => updateAvatar('hairColor', color)}
                    className={`h-8 w-full border-2 ${
                      currentAvatar.hairColor === color 
                        ? 'border-purple-400 ring-2 ring-purple-400/50' 
                        : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Eye Color */}
            <div>
              <h4 className="text-white mb-3 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Eye Color
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {eyeColors.map((color) => (
                  <Button
                    key={color}
                    onClick={() => updateAvatar('eyeColor', color)}
                    className={`h-8 w-full border-2 ${
                      currentAvatar.eyeColor === color 
                        ? 'border-purple-400 ring-2 ring-purple-400/50' 
                        : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Outfit */}
            <div>
              <h4 className="text-white mb-3 flex items-center gap-2">
                <Shirt className="w-4 h-4" />
                Outfit Style
              </h4>
              <div className="space-y-2">
                {outfits.map((outfit) => (
                  <Button
                    key={outfit}
                    onClick={() => updateAvatar('outfit', outfit)}
                    className={`w-full text-left justify-start ${
                      currentAvatar.outfit === outfit 
                        ? 'bg-purple-600 border-purple-400' 
                        : 'bg-gray-800 border-gray-600 text-gray-300'
                    }`}
                    variant="outline"
                  >
                    {outfit.charAt(0).toUpperCase() + outfit.slice(1).replace('-', ' ')}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Gender Selection */}
          <div>
            <h4 className="text-white mb-3">Gender</h4>
            <div className="flex gap-2">
              {['male', 'female', 'non-binary'].map((gender) => (
                <Button
                  key={gender}
                  onClick={() => updateAvatar('gender', gender)}
                  className={`${
                    currentAvatar.gender === gender 
                      ? 'bg-purple-600 border-purple-400' 
                      : 'bg-gray-800 border-gray-600 text-gray-300'
                  }`}
                  variant="outline"
                >
                  {gender.charAt(0).toUpperCase() + gender.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-center pt-4">
            <Button 
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2"
              onClick={() => console.log('Avatar saved:', currentAvatar)}
            >
              Save Avatar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default SimpleAvatarSystem;