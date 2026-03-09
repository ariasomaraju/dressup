'use client'

import { useState } from 'react'

// Types for our game state
type CharacterType = 'girl' | 'boy' | null
type GameScreen = 'character-select' | 'main-menu' | 'closet' | 'makeup' | 'hairdressing'

// Character appearance state
type CharacterAppearance = {
  hairColor: string
  topClothing: string
  topColor: string
  bottomClothing: string
  bottomColor: string
  lipstick: string
  eyeshadow: string
  blush: string
  mascara: boolean
  hairEffect: string
}

export default function DressUpGame() {
  // Game state
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('character-select')
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterType>(null)
  const [appearance, setAppearance] = useState<CharacterAppearance>({
    hairColor: '#8B4513', // Brown hair by default
    topClothing: 'none',
    topColor: '#3B82F6', // Blue
    bottomClothing: 'none',
    bottomColor: '#10B981', // Green
    lipstick: 'none',
    eyeshadow: 'none',
    blush: 'none',
    mascara: false,
    hairEffect: 'none'
  })

  // Reset function
  const resetGame = () => {
    setCurrentScreen('character-select')
    setSelectedCharacter(null)
    setAppearance({
      hairColor: '#8B4513',
      topClothing: 'none',
      topColor: '#3B82F6',
      bottomClothing: 'none',
      bottomColor: '#10B981',
      lipstick: 'none',
      eyeshadow: 'none',
      blush: 'none',
      mascara: false,
      hairEffect: 'none'
    })
  }

  // Character Selection Screen
  const CharacterSelectScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 to-purple-200 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-purple-800 mb-8">🎀 Dress Up Game 🎀</h1>
      <h2 className="text-2xl text-purple-600 mb-8">Choose Your Character!</h2>
      
      <div className="flex gap-8">
        <button
          onClick={() => {
            setSelectedCharacter('girl')
            setCurrentScreen('main-menu')
          }}
          className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          <div className="text-6xl mb-2">👩</div>
          <div>Woman 1</div>
        </button>
        
        <button
          onClick={() => {
            setSelectedCharacter('boy')
            setCurrentScreen('main-menu')
          }}
          className="bg-purple-400 hover:bg-purple-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          <div className="text-6xl mb-2">👱‍♀️</div>
          <div>Woman 2</div>
        </button>
      </div>
    </div>
  )

  // Main Menu Screen
  const MainMenuScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-green-200 flex">
      {/* Character Display */}
      <div className="w-1/2 flex items-center justify-center">
        <CharacterDisplay />
      </div>
      
      {/* Menu Options */}
      <div className="w-1/2 flex flex-col items-center justify-center p-8">
        <h2 className="text-3xl font-bold text-purple-800 mb-8">Where do you want to go?</h2>
        
        <div className="space-y-4">
          <button
            onClick={() => setCurrentScreen('closet')}
            className="bg-yellow-400 hover:bg-yellow-500 text-purple-800 font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
          >
            <div className="text-3xl mb-2">👗</div>
            <div className="text-lg font-bold">Closet Area</div>
          </button>
          
          <button
            onClick={() => setCurrentScreen('makeup')}
            className="bg-pink-400 hover:bg-pink-500 text-purple-800 font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
          >
            <div className="text-3xl mb-2">💄</div>
            <div className="text-lg font-bold">Make-up Area</div>
          </button>
          
          <button
            onClick={() => setCurrentScreen('hairdressing')}
            className="bg-purple-400 hover:bg-purple-500 text-purple-800 font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
          >
            <div className="text-3xl mb-2">💇</div>
            <div className="text-lg font-bold">Hairdressing Area</div>
          </button>
          
          <button
            onClick={resetGame}
            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg mt-8"
          >
            🔄 Start Over
          </button>
        </div>
      </div>
    </div>
  )

  // Character Display Component
  const CharacterDisplay = () => (
    <div className="relative">
      {/* Main character body */}
      <div className="flex flex-col items-center">
        {/* Hair - more realistic with layered effect, no gap */}
        <div className="relative">
          <div 
            className={`w-28 h-24 rounded-t-full ${appearance.hairEffect === 'sparkle' ? 'sparkle' : ''} shadow-inner`}
            style={{ 
              backgroundColor: appearance.hairColor,
              background: `linear-gradient(145deg, ${appearance.hairColor}, ${appearance.hairColor}dd)`
            }}
          />
          {/* Hair highlights */}
          <div 
            className="absolute top-2 left-6 w-16 h-12 rounded-t-full opacity-30 bg-white"
          />
        </div>
        
        {/* Neck */}
        <div className="w-6 h-4 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-sm -mt-3" />
        
        {/* Face - more oval and realistic */}
        <div className="w-24 h-28 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full relative shadow-lg border border-yellow-300 -mt-6">
          {/* Forehead highlight */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-6 bg-white opacity-20 rounded-full" />
          
          {/* Eyebrows */}
          <div className="absolute top-6 left-4 w-4 h-1 bg-gray-600 rounded-full transform -rotate-12" />
          <div className="absolute top-6 right-4 w-4 h-1 bg-gray-600 rounded-full transform rotate-12" />
          
          {/* Eyes - more realistic with white and iris */}
          <div className="flex gap-3 justify-center pt-8">
            <div className="relative">
              {/* Eye white */}
              <div className="w-5 h-4 bg-white rounded-full border border-gray-200" />
              {/* Iris */}
              <div className="absolute top-1 left-1 w-3 h-3 bg-blue-600 rounded-full" />
              {/* Pupil */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 bg-black rounded-full" />
              {/* Eye highlight */}
              <div className="absolute top-1.5 left-2 w-1 h-1 bg-white rounded-full" />
              {/* Eyeshadow */}
              {appearance.eyeshadow !== 'none' && (
                <div 
                  className="absolute -top-1 -left-1 w-6 h-3 rounded-full opacity-60"
                  style={{ backgroundColor: appearance.eyeshadow }}
                />
              )}
              {/* Mascara - longer eyelashes */}
              {appearance.mascara && (
                <>
                  <div className="absolute -top-1 left-0 w-px h-2 bg-black transform -rotate-12" />
                  <div className="absolute -top-1 left-1 w-px h-2 bg-black" />
                  <div className="absolute -top-1 left-2 w-px h-2 bg-black transform rotate-12" />
                  <div className="absolute -top-1 left-3 w-px h-2 bg-black transform rotate-24" />
                </>
              )}
            </div>
            <div className="relative">
              {/* Eye white */}
              <div className="w-5 h-4 bg-white rounded-full border border-gray-200" />
              {/* Iris */}
              <div className="absolute top-1 left-1 w-3 h-3 bg-blue-600 rounded-full" />
              {/* Pupil */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 bg-black rounded-full" />
              {/* Eye highlight */}
              <div className="absolute top-1.5 left-2 w-1 h-1 bg-white rounded-full" />
              {/* Eyeshadow */}
              {appearance.eyeshadow !== 'none' && (
                <div 
                  className="absolute -top-1 -left-1 w-6 h-3 rounded-full opacity-60"
                  style={{ backgroundColor: appearance.eyeshadow }}
                />
              )}
              {/* Mascara - longer eyelashes */}
              {appearance.mascara && (
                <>
                  <div className="absolute -top-1 left-0 w-px h-2 bg-black transform -rotate-24" />
                  <div className="absolute -top-1 left-1 w-px h-2 bg-black transform -rotate-12" />
                  <div className="absolute -top-1 left-2 w-px h-2 bg-black" />
                  <div className="absolute -top-1 left-3 w-px h-2 bg-black transform rotate-12" />
                </>
              )}
            </div>
          </div>
          
          {/* Nose - more visible */}
          <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
            <div className="w-3 h-4 bg-yellow-300 rounded-full shadow-sm border border-yellow-400" />
            {/* Nostrils */}
            <div className="absolute bottom-0 left-0.5 w-1 h-1 bg-yellow-400 rounded-full" />
            <div className="absolute bottom-0 right-0.5 w-1 h-1 bg-yellow-400 rounded-full" />
          </div>
          
          {/* Blush - more natural placement */}
          {appearance.blush !== 'none' && (
            <>
              <div className="absolute left-2 top-14 w-4 h-3 rounded-full opacity-70" 
                   style={{ backgroundColor: appearance.blush }} />
              <div className="absolute right-2 top-14 w-4 h-3 rounded-full opacity-70" 
                   style={{ backgroundColor: appearance.blush }} />
            </>
          )}
          
          {/* Mouth/Lipstick - happy smile instead of sad */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            {/* Happy smile shape */}
            <div 
              className="w-6 h-3 rounded-full border-b-4 border-transparent"
              style={{ 
                backgroundColor: appearance.lipstick !== 'none' ? appearance.lipstick : '#ffb3ba',
                background: `linear-gradient(145deg, ${appearance.lipstick !== 'none' ? appearance.lipstick : '#ffb3ba'}, ${appearance.lipstick !== 'none' ? appearance.lipstick + '88' : '#ffb3ba88'})`,
                borderBottomColor: appearance.lipstick !== 'none' ? appearance.lipstick : '#ff8a95',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
              }}
            />
            {/* Smile line for happiness */}
            <div 
              className="absolute -bottom-1 left-0 w-6 h-2 rounded-full opacity-70"
              style={{ 
                backgroundColor: appearance.lipstick !== 'none' ? appearance.lipstick : '#ff8a95',
                borderRadius: '0 0 50% 50%'
              }}
            />
          </div>
          
          {/* Chin highlight */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-3 bg-white opacity-10 rounded-full" />
        </div>
        
        {/* Arms */}
        <div className="absolute top-32 flex w-32 justify-between">
          <div className="w-4 h-20 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full transform -rotate-12 border border-yellow-400" />
          <div className="w-4 h-20 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full transform rotate-12 border border-yellow-400" />
        </div>
        
        {/* Hands */}
        <div className="absolute top-48 flex w-36 justify-between">
          <div className="w-6 h-6 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full transform -rotate-12 border border-yellow-400" />
          <div className="w-6 h-6 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-full transform rotate-12 border border-yellow-400" />
        </div>
        
        {/* Body/Top Clothing - more realistic torso */}
        {appearance.topClothing !== 'none' ? (
          <div className="relative">
            <div 
              className={`w-20 h-24 mt-1 shadow-md ${
                appearance.topClothing === 'dress' 
                  ? 'rounded-t-lg rounded-b-3xl w-28' 
                  : 'rounded-lg'
              }`}
              style={{ 
                backgroundColor: appearance.topColor,
                background: `linear-gradient(145deg, ${appearance.topColor}, ${appearance.topColor}dd)`
              }}
            >
              {/* Clothing details */}
              {appearance.topClothing === 'tshirt' && (
                <>
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-white opacity-30 rounded" />
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white opacity-20 rounded" />
                </>
              )}
              {appearance.topClothing === 'dress' && (
                <>
                  <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white opacity-20 rounded-full" />
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-white opacity-30 rounded" />
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="w-20 h-24 bg-gradient-to-b from-yellow-100 to-yellow-200 mt-1 rounded-lg shadow-inner border-2 border-yellow-400" />
        )}
        
        {/* Bottom Clothing (only show if not wearing dress) - more realistic */}
        {appearance.topClothing !== 'dress' && appearance.bottomClothing !== 'none' && (
          <div 
            className={`w-18 h-14 mt-1 shadow-md relative ${
              appearance.bottomClothing === 'shorts' ? 'rounded-lg' : 'rounded-t-lg'
            }`}
            style={{ 
              backgroundColor: appearance.bottomColor,
              background: `linear-gradient(145deg, ${appearance.bottomColor}, ${appearance.bottomColor}dd)`
            }}
          >
            {/* Clothing seams */}
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-12 h-px bg-white opacity-30" />
            {appearance.bottomClothing === 'pants' && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 w-px h-6 bg-white opacity-30" />
            )}
          </div>
        )}
        
        {/* Legs - more realistic with knees */}
        <div className="flex gap-3 mt-2">
          <div className="relative">
            <div className="w-5 h-18 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-lg shadow-inner border border-yellow-400" />
            {/* Knee */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-yellow-300 rounded-full opacity-50" />
          </div>
          <div className="relative">
            <div className="w-5 h-18 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-lg shadow-inner border border-yellow-400" />
            {/* Knee */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-yellow-300 rounded-full opacity-50" />
          </div>
        </div>
        
        {/* Feet */}
        <div className="flex gap-3 mt-1">
          <div className="w-8 h-4 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-full shadow-sm" />
          <div className="w-8 h-4 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-full shadow-sm" />
        </div>
      </div>
    </div>
  )

  // Closet Screen
  const ClosetScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-yellow-200 to-orange-200 flex">
      <div className="w-1/2 flex items-center justify-center">
        <CharacterDisplay />
      </div>
      
      <div className="w-1/2 p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-purple-800">👗 Closet</h2>
          <button
            onClick={() => setCurrentScreen('main-menu')}
            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg"
          >
            ← Back
          </button>
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-4">Choose Top:</h3>
            <div className="flex gap-4">
              <button
                onClick={() => setAppearance(prev => ({ ...prev, topClothing: 'tshirt' }))}
                className="bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg"
              >
                👕 T-Shirt
              </button>
              <button
                onClick={() => setAppearance(prev => ({ ...prev, topClothing: 'dress' }))}
                className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-lg"
              >
                👗 Dress
              </button>
            </div>
          </div>
          
          {appearance.topClothing === 'tshirt' && (
            <div>
              <h3 className="text-xl font-bold mb-4">Choose Bottom:</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setAppearance(prev => ({ ...prev, bottomClothing: 'pants' }))}
                  className="bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-lg"
                >
                  👖 Pants
                </button>
                <button
                  onClick={() => setAppearance(prev => ({ ...prev, bottomClothing: 'shorts' }))}
                  className="bg-yellow-400 hover:bg-yellow-500 text-purple-800 font-bold py-2 px-4 rounded-lg"
                >
                  🩳 Shorts
                </button>
              </div>
            </div>
          )}
          
          <div>
            <h3 className="text-xl font-bold mb-4">Pick Colors:</h3>
            <div className="space-y-2">
              <div>Top Color:</div>
              <div className="flex gap-2">
                {['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'].map(color => (
                  <button
                    key={color}
                    onClick={() => setAppearance(prev => ({ ...prev, topColor: color }))}
                    className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-600"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              
              {appearance.topClothing === 'tshirt' && (
                <>
                  <div className="mt-4">Bottom Color:</div>
                  <div className="flex gap-2">
                    {['#1F2937', '#059669', '#DC2626', '#7C3AED', '#F97316'].map(color => (
                      <button
                        key={color}
                        onClick={() => setAppearance(prev => ({ ...prev, bottomColor: color }))}
                        className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-600"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Makeup Screen
  const MakeupScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 to-red-200 flex">
      <div className="w-1/2 flex items-center justify-center">
        <CharacterDisplay />
      </div>
      
      <div className="w-1/2 p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-purple-800">💄 Make-up</h2>
          <button
            onClick={() => setCurrentScreen('main-menu')}
            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg"
          >
            ← Back
          </button>
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-4">💋 Lipstick:</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setAppearance(prev => ({ ...prev, lipstick: 'none' }))}
                className="bg-gray-300 text-gray-700 font-bold py-2 px-3 rounded-lg text-sm"
              >
                None
              </button>
              {['#FF1493', '#FF6347', '#DC143C', '#FF69B4'].map(color => (
                <button
                  key={color}
                  onClick={() => setAppearance(prev => ({ ...prev, lipstick: color }))}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-600"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">✨ Eyeshadow:</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setAppearance(prev => ({ ...prev, eyeshadow: 'none' }))}
                className="bg-gray-300 text-gray-700 font-bold py-2 px-3 rounded-lg text-sm"
              >
                None
              </button>
              {['#9333EA', '#3B82F6', '#10B981', '#F59E0B'].map(color => (
                <button
                  key={color}
                  onClick={() => setAppearance(prev => ({ ...prev, eyeshadow: color }))}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-600"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">😊 Blush:</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setAppearance(prev => ({ ...prev, blush: 'none' }))}
                className="bg-gray-300 text-gray-700 font-bold py-2 px-3 rounded-lg text-sm"
              >
                None
              </button>
              {['#FFB6C1', '#FF69B4', '#FF1493', '#FFA07A'].map(color => (
                <button
                  key={color}
                  onClick={() => setAppearance(prev => ({ ...prev, blush: color }))}
                  className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-600"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">👁️ Mascara:</h3>
            <button
              onClick={() => setAppearance(prev => ({ ...prev, mascara: !prev.mascara }))}
              className={`font-bold py-2 px-4 rounded-lg ${
                appearance.mascara 
                  ? 'bg-black text-white' 
                  : 'bg-gray-300 text-gray-700'
              }`}
            >
              {appearance.mascara ? 'Remove' : 'Apply'} Mascara
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  // Hairdressing Screen
  const HairdressingScreen = () => {
    const [currentTool, setCurrentTool] = useState<string>('')

    const useTool = (tool: string) => {
      setCurrentTool(tool)
      
      if (tool === 'brush') {
        // Simple brush effect - make hair appear "styled"
        setTimeout(() => setCurrentTool(''), 1000)
      } else if (tool === 'dryer') {
        // Hair dryer effect
        setTimeout(() => setCurrentTool(''), 1500)
      } else if (tool === 'wash') {
        // Washing resets hair to clean state - back to original brown color
        setAppearance(prev => ({ 
          ...prev, 
          hairColor: '#8B4513', // Reset to original brown
          hairEffect: 'none' 
        }))
        setTimeout(() => setCurrentTool(''), 1000)
      }
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-200 to-blue-200 flex">
        <div className="w-1/2 flex items-center justify-center">
          <div className="relative">
            <CharacterDisplay />
            {currentTool === 'brush' && (
              <div className="absolute -top-4 -right-4 text-2xl animate-bounce">🪮</div>
            )}
            {currentTool === 'dryer' && (
              <div className="absolute -top-4 -right-4 text-2xl animate-bounce">💨</div>
            )}
            {currentTool === 'wash' && (
              <div className="absolute -top-4 -right-4 text-2xl animate-bounce">🫧</div>
            )}
          </div>
        </div>
        
        <div className="w-1/2 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-purple-800">💇 Hairdressing</h2>
            <button
              onClick={() => setCurrentScreen('main-menu')}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg"
            >
              ← Back
            </button>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-4">🛠️ Hair Tools:</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => useTool('brush')}
                  className="bg-yellow-400 hover:bg-yellow-500 text-purple-800 font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentTool !== '' && currentTool !== 'wash'}
                >
                  🪮 Brush
                </button>
                <button
                  onClick={() => useTool('dryer')}
                  className="bg-blue-400 hover:bg-blue-500 text-purple-800 font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentTool !== '' && currentTool !== 'wash'}
                >
                  💨 Hair Dryer
                </button>
                <button
                  onClick={() => useTool('wash')}
                  className="bg-cyan-400 hover:bg-cyan-500 text-purple-800 font-bold py-2 px-4 rounded-lg"
                >
                  🫧 Wash Hair
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">🎨 Hair Color Spray:</h3>
              <div className="flex gap-2 flex-wrap">
                {[
                  { color: '#8B4513', name: 'Brown' },
                  { color: '#FFD700', name: 'Blonde' },
                  { color: '#000000', name: 'Black' },
                  { color: '#FF1493', name: 'Pink' },
                  { color: '#9333EA', name: 'Purple' },
                  { color: '#3B82F6', name: 'Blue' },
                  { color: '#10B981', name: 'Green' },
                  { color: '#EF4444', name: 'Red' }
                ].map(({ color, name }) => (
                  <button
                    key={color}
                    onClick={() => {
                      setAppearance(prev => ({ ...prev, hairColor: color, hairEffect: 'sparkle' }))
                      setTimeout(() => {
                        setAppearance(prev => ({ ...prev, hairEffect: 'none' }))
                      }, 1000)
                    }}
                    className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:bg-opacity-30"
                  >
                    <div 
                      className="w-8 h-8 rounded-full border-2 border-gray-300"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-xs">{name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {currentTool && (
              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <p className="text-lg">
                  {currentTool === 'brush' && '🪮 Brushing hair...'}
                  {currentTool === 'dryer' && '💨 Blow drying hair...'}
                  {currentTool === 'wash' && '🫧 Washing hair clean...'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Main render function
  const renderScreen = () => {
    switch (currentScreen) {
      case 'character-select':
        return <CharacterSelectScreen />
      case 'main-menu':
        return <MainMenuScreen />
      case 'closet':
        return <ClosetScreen />
      case 'makeup':
        return <MakeupScreen />
      case 'hairdressing':
        return <HairdressingScreen />
      default:
        return <CharacterSelectScreen />
    }
  }

  return <div className="font-sans">{renderScreen()}</div>
}