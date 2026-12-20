import { NativeTabs } from 'expo-router/native-tabs';
import type { ReactNode } from 'react';

import { useTheme } from '@/hooks/use-theme';

function Abas({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <NativeTabs
      backgroundColor={theme.background}
      indicatorColor={theme.backgroundSelected}
      labelStyle={{ selected: { color: theme.primary } }}
      tintColor={theme.primary}>
      {children}
    </NativeTabs>
  );
}

/** Abas do painel do CT (Kru / administração). */
export function AbasKru() {
  return (
    <Abas>
      <NativeTabs.Trigger name="(inicio)">
        <NativeTabs.Trigger.Label>Início</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="alunos">
        <NativeTabs.Trigger.Label>Alunos</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.2.fill" md="group" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="mensalidades">
        <NativeTabs.Trigger.Label>Mensalidades</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="dollarsign.circle.fill" md="payments" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="horarios">
        <NativeTabs.Trigger.Label>Horários</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="avisos">
        <NativeTabs.Trigger.Label>Avisos</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="megaphone.fill" md="campaign" />
      </NativeTabs.Trigger>
    </Abas>
  );
}

/** Abas da prévia do app do aluno (Fase 2). */
export function AbasAluno() {
  return (
    <Abas>
      <NativeTabs.Trigger name="(inicio)">
        <NativeTabs.Trigger.Label>Início</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.text.rectangle.fill" md="badge" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="conquistas">
        <NativeTabs.Trigger.Label>Conquistas</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="trophy.fill" md="emoji_events" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="horarios">
        <NativeTabs.Trigger.Label>Horários</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="avisos">
        <NativeTabs.Trigger.Label>Avisos</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="megaphone.fill" md="campaign" />
      </NativeTabs.Trigger>
    </Abas>
  );
}
