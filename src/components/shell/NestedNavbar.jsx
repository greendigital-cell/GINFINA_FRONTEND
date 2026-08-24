import { Box, Divider, Group, NavLink, ScrollArea, Text, Tooltip } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { Link, useLocation } from 'react-router-dom';
import { IconHome, IconFolder, IconTool, IconListDetails, IconFileText, IconChecks, IconShoppingCart, IconCircleCheck, IconShield, IconChartBar, IconSettings, IconSparkles } from '@tabler/icons-react';
import { navigationGroups } from '../../config/navigation';
import { resolveDemoPath } from '../../utils/routes';

const ICONS = [IconHome, IconFolder, IconTool, IconListDetails, IconFileText, IconChecks, IconShoppingCart, IconCircleCheck, IconShield, IconChartBar, IconSettings, IconSparkles];

export default function NestedNavbar({ onNavigate }) {
  const location = useLocation();
  const tablet = useMediaQuery('(min-width: 48em) and (max-width: 74.99em)');

  return (
    <>
      <Box p={tablet ? 'xs' : 'md'}>
        <Text size="xs" fw={700} c="dimmed" tt="uppercase" style={{ letterSpacing: 1 }}>
          {tablet ? 'GIN' : 'Engineering Workbench'}
        </Text>
      </Box>
      <Divider />
      <ScrollArea style={{ flex: 1 }} p="xs">
        <Box>
          {navigationGroups.map((group, index) => {
            const Icon = ICONS[index] || IconFolder;
            const active = group.items.some((s) => location.pathname.startsWith(resolveDemoPath(s.route)));

            if (tablet) {
              const first = group.items[0];
              const target = first ? resolveDemoPath(first.route) : '/ginfina/workbench';
              return (
                <Tooltip key={group.label} label={group.label} position="right">
                  <NavLink
                    component={Link}
                    to={target}
                    active={active}
                    label={null}
                    leftSection={<Icon size={20} />}
                    onClick={onNavigate}
                    style={{ justifyContent: 'center' }}
                  />
                </Tooltip>
              );
            }

            return (
              <NavLink
                key={group.label}
                label={
                  <Text
                    size="xs"
                    fw={600}
                    c="dimmed"
                    tt="uppercase"
                    style={{ letterSpacing: '0.06em' }}
                  >
                    {group.label}
                  </Text>
                }
                leftSection={<Icon size={16} color="var(--mantine-color-dimmed)" />}
                defaultOpened={active}
              >
                {group.items.map((screen) => (
                  <NavLink
                    key={screen.id}
                    component={Link}
                    to={resolveDemoPath(screen.route)}
                    label={screen.shortName ?? screen.name}
                    active={location.pathname === resolveDemoPath(screen.route)}
                    onClick={onNavigate}
                  />
                ))}
              </NavLink>
            );
          })}
        </Box>
      </ScrollArea>
      <Divider />
      <Group p={tablet ? 'xs' : 'md'} justify="space-between">
        <div>
          {!tablet && (
            <>
              <Text size="xs" fw={700}>R1.0 Pilot</Text>
              <Text size="xs" c="dimmed">GX1 · Mantine</Text>
            </>
          )}
        </div>
      </Group>
    </>
  );
}
