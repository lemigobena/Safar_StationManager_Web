import { OperatorsManager, type OperatorsManagerProps } from '../components/OperatorsManager';

export function OperatorsPage(props: Omit<OperatorsManagerProps, 'showHeader'>) {
  return <OperatorsManager {...props} showHeader />;
}

