// Configuration des étapes - facile à modifier et extensible

export interface Step {
  id: string
  name: string
  slug: string
  title: string
  description: string
  component: string
}

export const steps: Step[] = [
      {
    id: 'step-0',
    name: 'configuration',
    slug: 'configuration',
    title: 'Sélectionnez votre configuration',
    description: 'Choisissez le type de structure que vous souhaitez configurer',
    component: 'ConfigStep',
  },
  {
    id: 'step-1',
    name: 'Produit',
    slug: 'produit',
    title: 'Sélectionnez votre produit',
    description: 'Choisissez le type de produit que vous souhaitez configurer',
    component: 'ProductSelection',
  },
  {
    id: 'step-3',
    name: 'modele',
    slug: 'modele',
    title: 'Choisissez les modéles',
    description: 'Sélectionnez le type et la couleur des matériaux',
    component: 'MaterialsStep',
  },
  {
    id: 'step-2',
    name: 'Dimensions',
    slug: 'dimensions',
    title: 'Définissez les dimensions',
    description: 'Sélectionnez les dimensions qui correspondent à vos besoins',
    component: 'DimensionsStep',
  },

  {
    id: 'step-4',
    name: 'Accessoires',
    slug: 'accessoires',
    title: 'Ajoutez des accessoires',
    description: 'Complétez votre configuration avec des accessoires optionnels',
    component: 'AccessoriesStep',
  },
  {
    id: 'step-5',
    name: 'Résumé',
    slug: 'resume',
    title: 'Résumé de votre commande',
    description: 'Vérifiez votre configuration et confirmez votre commande',
    component: 'SummaryStep',
  },
]

export const getStepBySlug = (slug: string): Step | undefined => {
  return steps.find(s => s.slug === slug)
}

export const getStepIndex = (slug: string): number => {
  return steps.findIndex(s => s.slug === slug)
}

export const getNextStep = (currentSlug: string): Step | undefined => {
  const index = getStepIndex(currentSlug)
  return index < steps.length - 1 ? steps[index + 1] : undefined
}

export const getPreviousStep = (currentSlug: string): Step | undefined => {
  const index = getStepIndex(currentSlug)
  return index > 0 ? steps[index - 1] : undefined
}
