import {useMemo, useState} from 'react'
import {Box, Button, Card, Flex, Stack, Text, TextInput} from '@sanity/ui'
import {set, unset, type StringInputProps} from 'sanity'
import {WIN95_ICONS, WIN95_ICONS_CDN} from '../schemaTypes/website/win95Icons'

const byName = new Map(WIN95_ICONS.map((icon) => [icon.name, icon]))

/** A Win95 preset icon as an <img>, for the picker and list previews. */
export function Win95IconImage({name, size = 32}: {name: string; size?: number}) {
  const icon = byName.get(name)
  if (!icon) return null
  return (
    <img
      src={WIN95_ICONS_CDN + icon.file}
      alt=""
      width={size}
      height={size}
      style={{imageRendering: 'pixelated', display: 'block'}}
    />
  )
}

// Picks one of the Win95 icons in win95Icons.ts (the ones the site serves) from a grid of
// thumbnails, grouped and searchable.
export function Win95IconInput({value, onChange, readOnly}: StringInputProps) {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(!value)
  const current = value ? byName.get(value) : undefined

  const groups = useMemo(() => {
    const term = search.trim().toLowerCase()
    const matches = WIN95_ICONS.filter(
      (icon) => !term || icon.label.toLowerCase().includes(term) || icon.name.toLowerCase().includes(term),
    )
    return [...new Set(matches.map((icon) => icon.group))].map((group) => ({
      group,
      icons: matches.filter((icon) => icon.group === group),
    }))
  }, [search])

  return (
    <Stack gap={3}>
      <Flex align="center" gap={3}>
        <Card border radius={2} padding={2} tone="transparent" style={{background: '#008080'}}>
          <Box style={{width: 32, height: 32}}>{value && <Win95IconImage name={value} />}</Box>
        </Card>
        <Box flex={1}>
          <Text size={1} weight="semibold">
            {current ? current.label : value ? `${value} (no longer in the list)` : 'No icon picked'}
          </Text>
        </Box>
        {!readOnly && (
          <Button mode="ghost" text={open ? 'Close' : 'Change'} onClick={() => setOpen(!open)} />
        )}
        {!readOnly && value && <Button mode="ghost" tone="critical" text="Clear" onClick={() => onChange(unset())} />}
      </Flex>

      {open && !readOnly && (
        <Card border radius={2} padding={3}>
          <Stack gap={3}>
            <TextInput
              placeholder="Search icons, e.g. folder, globe, mail"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
            <Box style={{maxHeight: 320, overflowY: 'auto'}}>
              <Stack gap={4}>
                {groups.map(({group, icons}) => (
                  <Stack key={group} gap={2}>
                    <Text size={1} muted>
                      {group}
                    </Text>
                    <Box style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(76px, 1fr))', gap: 4}}>
                      {icons.map((icon) => (
                        <Button
                          key={icon.name}
                          mode={icon.name === value ? 'default' : 'bleed'}
                          tone={icon.name === value ? 'primary' : 'default'}
                          padding={2}
                          title={icon.label}
                          onClick={() => {
                            onChange(set(icon.name))
                            setOpen(false)
                          }}
                        >
                          <Stack gap={2} style={{alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
                            <Win95IconImage name={icon.name} />
                            <Text size={0} align="center" textOverflow="ellipsis" style={{maxWidth: 64}}>
                              {icon.label}
                            </Text>
                          </Stack>
                        </Button>
                      ))}
                    </Box>
                  </Stack>
                ))}
                {!groups.length && (
                  <Text size={1} muted>
                    No icon matches “{search}”.
                  </Text>
                )}
              </Stack>
            </Box>
          </Stack>
        </Card>
      )}
    </Stack>
  )
}
