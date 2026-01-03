
import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'retatrutide-group',
    baseName: 'Retatrutide',
    chemicalName: 'GLP-1/GIP/GCGR Triple Agonist',
    purity: '99.8%',
    category: 'Fat Loss',
    description: 'Retatrutide is an experimental triple hormone receptor agonist researched for its profound effects on weight management. It targets GLP-1 (glucagon-like peptide-1), GIP (glucose-dependent insulinotropic polypeptide), and GCGR (glucagon) receptors, offering a multi-pathway approach to metabolic regulation and obesity research. Scientific studies suggest it may significantly reduce body mass by increasing energy expenditure and suppressing appetite through synergistic receptor activation.',
    image: 'https://images.unsplash.com/photo-1583912267550-d44d7a125820?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [99.2, 99.5, 99.8, 99.7, 99.8],
    variants: [
      { id: 'RT5', name: 'RT5', size: '5mg/vial, 10vial/kit', price: 265 },
      { id: 'RT10', name: 'RT10', size: '10mg/vial, 10vial/kit', price: 350 },
      { id: 'RT15', name: 'RT15', size: '15mg/vial, 10vial/kit', price: 420 },
      { id: 'RT20', name: 'RT20', size: '20mg/vial, 10vial/kit', price: 495 },
      { id: 'RT30', name: 'RT30', size: '30mg/vial, 10vial/kit', price: 615 },
      { id: 'RT40', name: 'RT40', size: '40mg/vial, 10vial/kit', price: 750 },
      { id: 'RT50', name: 'RT50', size: '50mg/vial, 10vial/kit', price: 860 },
      { id: 'RT60', name: 'RT60', size: '60mg/vial, 10vial/kit', price: 945 },
    ]
  },
  {
    id: 'tirzepatide-group',
    baseName: 'Tirzepatide',
    chemicalName: 'GIP/GLP-1 Receptor Agonist',
    purity: '99.7%',
    category: 'Fat Loss',
    description: 'Tirzepatide is a dual-acting receptor agonist that mimics the actions of two metabolic hormones: GIP and GLP-1. In research settings, it has demonstrated exceptional efficacy in improving glycemic control and facilitating weight loss. By activating these receptors, it helps regulate insulin secretion, slows gastric emptying, and increases feelings of satiety, making it a primary subject for next-generation metabolic research.',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [99.1, 99.4, 99.7, 99.6, 99.7],
    variants: [
      { id: 'TR5', name: 'TR5', size: '5mg/vial, 10vial/kit', price: 250 },
      { id: 'TR10', name: 'TR10', size: '10mg/vial, 10vial/kit', price: 320 },
      { id: 'TR15', name: 'TR15', size: '15mg/vial, 10vial/kit', price: 370 },
      { id: 'TR20', name: 'TR20', size: '20mg/vial, 10vial/kit', price: 445 },
      { id: 'TR30', name: 'TR30', size: '30mg/vial, 10vial/kit', price: 550 },
      { id: 'TR40', name: 'TR40', size: '40mg/vial, 10vial/kit', price: 625 },
      { id: 'TR50', name: 'TR50', size: '50mg/vial, 10vial/kit', price: 745 },
      { id: 'TR60', name: 'TR60', size: '60mg/vial, 10vial/kit', price: 850 },
    ]
  },
  {
    id: 'ghk-cu-group',
    baseName: 'GHK-CU',
    chemicalName: 'Copper Peptide',
    purity: '99.9%',
    category: 'Healing',
    description: 'GHK-Cu is a naturally occurring copper complex first identified in human plasma. It is highly regarded in tissue engineering and dermatological research for its ability to promote collagen synthesis, accelerate wound healing, and reduce inflammation. Research suggests it may reset genes involved in aging and tissue regeneration to a more youthful state.',
    image: 'https://images.unsplash.com/photo-1579165466541-74e214905668?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [99.6, 99.8, 99.9, 99.8, 99.9],
    variants: [
      { id: 'CU50', name: 'CU50', size: '50mg/vial, 10vial/kit', price: 150 },
      { id: 'CU100', name: 'CU100', size: '100mg/vial, 10vial/kit', price: 300 },
    ]
  },
  {
    id: 'bpc-157-group',
    baseName: 'BPC-157',
    chemicalName: 'Body Protection Compound 157',
    purity: '99.8%',
    category: 'Healing',
    description: 'BPC-157 is a pentadecapeptide derived from a protective protein found in the stomach. It is a focus of regenerative medicine research due to its significant cytoprotective activity. It has been shown to accelerate the healing of multiple tissues, including tendons, muscles, and ligaments, and may also improve intestinal health through its angiogenic and anti-inflammatory mechanisms.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9d39d6917?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [99.2, 99.5, 99.8, 99.7, 99.8],
    variants: [
      { id: 'BPC5', name: '5mg', size: '5mg/vial, 10vial/kit', price: 200 },
      { id: 'BPC10', name: '10mg', size: '10mg/vial, 10vial/kit', price: 300 },
    ]
  },
  {
    id: 'semax-group',
    baseName: 'Semax',
    chemicalName: 'Nootropic Peptide',
    purity: '99.6%',
    category: 'Cognitive',
    description: 'Semax is a synthetic peptide based on a fragment of the ACTH hormone. It is studied for its neuroprotective and neurorestorative properties. Research indicates it may increase levels of Brain-Derived Neurotrophic Factor (BDNF) and enhance cognitive function, memory, and attention while protecting the brain from oxidative stress and metabolic damage.',
    image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [98.9, 99.2, 99.6, 99.4, 99.6],
    variants: [
      { id: 'SX5', name: '5mg', size: '5mg/vial, 10vial/kit', price: 200 },
      { id: 'SX10', name: '10mg', size: '10mg/vial, 10vial/kit', price: 300 },
    ]
  },
  {
    id: 'selank-group',
    baseName: 'Selank',
    chemicalName: 'Anxiolytic Peptide',
    purity: '99.5%',
    category: 'Cognitive',
    description: 'Selank is a synthetic heptapeptide with potent anxiolytic (anti-anxiety) and immunomodulatory effects. It is used in research to study the modulation of GABA and serotonin systems. Unlike traditional anti-anxiety compounds, research suggest Selank lacks sedative or addictive properties, making it an interesting candidate for cognitive and emotional health studies.',
    image: 'https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&q=80&w=400&h=400',
    hplcChart: [98.8, 99.1, 99.5, 99.3, 99.5],
    variants: [
      { id: 'SL5', name: '5mg', size: '5mg/vial, 10vial/kit', price: 200 },
      { id: 'SL10', name: '10mg', size: '10mg/vial, 10vial/kit', price: 300 },
    ]
  }
];
