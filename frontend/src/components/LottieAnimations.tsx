// Lottie Animation Components
import React from 'react';
import Lottie from 'lottie-react';
import { useReducedMotion } from 'framer-motion';

// AI Thinking / Neural Network animation data (simplified inline)
const aiThinkingData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "AI Thinking",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Circle 1",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [100] }, { t: 30, s: [40] }, { t: 60, s: [100] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50] },
        s: { a: 1, k: [{ t: 0, s: [100, 100] }, { t: 30, s: [120, 120] }, { t: 60, s: [100, 100] }] }
      },
      shapes: [
        {
          ty: "el",
          s: { a: 0, k: [40, 40] },
          p: { a: 0, k: [0, 0] }
        },
        {
          ty: "st",
          c: { a: 0, k: [0.31, 0.56, 0.97, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 }
        }
      ]
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Circle 2",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 10, s: [100] }, { t: 40, s: [40] }, { t: 60, s: [100] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50] },
        s: { a: 1, k: [{ t: 10, s: [100, 100] }, { t: 40, s: [140, 140] }, { t: 60, s: [100, 100] }] }
      },
      shapes: [
        {
          ty: "el",
          s: { a: 0, k: [60, 60] },
          p: { a: 0, k: [0, 0] }
        },
        {
          ty: "st",
          c: { a: 0, k: [0.65, 0.55, 0.98, 1] },
          o: { a: 0, k: 60 },
          w: { a: 0, k: 1.5 }
        }
      ]
    }
  ]
};

// Success checkmark animation data
const successCheckData = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 45,
  w: 100,
  h: 100,
  nm: "Success",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Check",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 20, s: [110, 110] }, { t: 30, s: [100, 100] }] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  c: false,
                  v: [[-15, 0], [-5, 10], [15, -10]],
                  i: [[0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0]]
                }
              }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.13, 0.77, 0.37, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 4 },
              lc: 2,
              lj: 2
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        }
      ]
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50] },
        s: { a: 1, k: [{ t: 0, s: [0, 0] }, { t: 15, s: [105, 105] }, { t: 25, s: [100, 100] }] }
      },
      shapes: [
        {
          ty: "el",
          s: { a: 0, k: [50, 50] },
          p: { a: 0, k: [0, 0] }
        },
        {
          ty: "st",
          c: { a: 0, k: [0.13, 0.77, 0.37, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 3 }
        }
      ]
    }
  ]
};

// Loading/scanning animation
const loadingScanData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "Loading",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Scan Line",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [100] }, { t: 30, s: [50] }, { t: 60, s: [100] }] },
        r: { a: 0, k: 0 },
        p: { a: 1, k: [{ t: 0, s: [50, 20] }, { t: 30, s: [50, 80] }, { t: 60, s: [50, 20] }] },
        s: { a: 0, k: [100, 100] }
      },
      shapes: [
        {
          ty: "rc",
          s: { a: 0, k: [60, 3] },
          r: { a: 0, k: 2 },
          p: { a: 0, k: [0, 0] }
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.96, 0.62, 0.04, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Frame",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50] },
        s: { a: 0, k: [100, 100] }
      },
      shapes: [
        {
          ty: "rc",
          s: { a: 0, k: [70, 70] },
          r: { a: 0, k: 8 },
          p: { a: 0, k: [0, 0] }
        },
        {
          ty: "st",
          c: { a: 0, k: [0.42, 0.44, 0.5, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 }
        }
      ]
    }
  ]
};

// Rocket launch animation
const rocketLaunchData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "Rocket",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Rocket",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: -45 },
        p: { a: 1, k: [{ t: 0, s: [70, 70] }, { t: 45, s: [30, 30] }] },
        s: { a: 0, k: [100, 100] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  c: true,
                  v: [[0, -12], [6, 6], [0, 3], [-6, 6]],
                  i: [[0, 0], [0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0], [0, 0]]
                }
              }
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.31, 0.56, 0.97, 1] },
              o: { a: 0, k: 100 }
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        }
      ]
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Trail",
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 15, s: [80] }, { t: 45, s: [0] }] },
        r: { a: 0, k: -45 },
        p: { a: 1, k: [{ t: 0, s: [78, 78] }, { t: 45, s: [38, 38] }] },
        s: { a: 1, k: [{ t: 0, s: [50, 50] }, { t: 45, s: [150, 150] }] }
      },
      shapes: [
        {
          ty: "el",
          s: { a: 0, k: [8, 20] },
          p: { a: 0, k: [0, 10] }
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.96, 0.62, 0.04, 1] },
          o: { a: 0, k: 80 }
        }
      ]
    }
  ]
};

// Dumbbell/fitness animation
const dumbbellData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "Dumbbell",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Dumbbell",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 15, s: [-10] }, { t: 30, s: [0] }, { t: 45, s: [10] }, { t: 60, s: [0] }] },
        p: { a: 1, k: [{ t: 0, s: [50, 50] }, { t: 15, s: [50, 45] }, { t: 30, s: [50, 50] }, { t: 45, s: [50, 45] }, { t: 60, s: [50, 50] }] },
        s: { a: 0, k: [100, 100] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "rc", s: { a: 0, k: [40, 6] }, r: { a: 0, k: 3 }, p: { a: 0, k: [0, 0] } },
            { ty: "fl", c: { a: 0, k: [0.42, 0.44, 0.5, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        },
        {
          ty: "gr",
          it: [
            { ty: "rc", s: { a: 0, k: [10, 20] }, r: { a: 0, k: 2 }, p: { a: 0, k: [-20, 0] } },
            { ty: "fl", c: { a: 0, k: [0.13, 0.77, 0.37, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        },
        {
          ty: "gr",
          it: [
            { ty: "rc", s: { a: 0, k: [10, 20] }, r: { a: 0, k: 2 }, p: { a: 0, k: [20, 0] } },
            { ty: "fl", c: { a: 0, k: [0.13, 0.77, 0.37, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ]
    }
  ]
};

interface LottieAnimationProps {
  size?: number;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
}

export const AIThinkingAnimation: React.FC<LottieAnimationProps> = ({ 
  size = 48, 
  loop = true, 
  autoplay = true,
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <i className="bx bx-loader-alt text-accent-primary" style={{ fontSize: size * 0.6 }} />
      </div>
    );
  }
  
  return (
    <Lottie 
      animationData={aiThinkingData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};

export const SuccessAnimation: React.FC<LottieAnimationProps> = ({ 
  size = 48, 
  loop = false, 
  autoplay = true,
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <i className="bx bx-check-circle text-accent-green" style={{ fontSize: size * 0.6 }} />
      </div>
    );
  }
  
  return (
    <Lottie 
      animationData={successCheckData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};

export const LoadingScanAnimation: React.FC<LottieAnimationProps> = ({ 
  size = 48, 
  loop = true, 
  autoplay = true,
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <i className="bx bx-search-alt text-accent-amber" style={{ fontSize: size * 0.6 }} />
      </div>
    );
  }
  
  return (
    <Lottie 
      animationData={loadingScanData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};

export const RocketLaunchAnimation: React.FC<LottieAnimationProps> = ({ 
  size = 48, 
  loop = false, 
  autoplay = true,
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <i className="bx bx-rocket text-accent-primary" style={{ fontSize: size * 0.6 }} />
      </div>
    );
  }
  
  return (
    <Lottie 
      animationData={rocketLaunchData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};

export const DumbbellAnimation: React.FC<LottieAnimationProps> = ({ 
  size = 48, 
  loop = true, 
  autoplay = true,
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <i className="bx bx-dumbbell text-accent-green" style={{ fontSize: size * 0.6 }} />
      </div>
    );
  }
  
  return (
    <Lottie 
      animationData={dumbbellData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};
