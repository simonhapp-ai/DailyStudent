import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const PHOTO_BUCKET = 'note-attachments'
const PAGE = 1000

// Files live at <user>/<note>/<file>. Storage has no "delete folder", so every
// file has to be listed and removed by name.
async function listFiles(admin: SupabaseClient, folder: string): Promise<string[]> {
  const files: string[] = []
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await admin.storage.from(PHOTO_BUCKET).list(folder, { limit: PAGE, offset })
    if (error) throw error
    for (const entry of data) {
      const path = `${folder}/${entry.name}`
      // Folders come back without an id.
      if (entry.id === null) files.push(...await listFiles(admin, path))
      else files.push(path)
    }
    if (data.length < PAGE) return files
  }
}

async function deletePhotos(admin: SupabaseClient, userId: string): Promise<void> {
  const files = await listFiles(admin, userId)
  for (let i = 0; i < files.length; i += PAGE) {
    const { error } = await admin.storage.from(PHOTO_BUCKET).remove(files.slice(i, i + PAGE))
    if (error) throw error
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS })
  }

  const authHeader = req.headers.get('Authorization')
  if (!authHeader) {
    return new Response(JSON.stringify({ error: 'Nicht authentifiziert' }), {
      status: 401,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

  // Verify the user's JWT
  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  })
  const { data: { user }, error: authError } = await userClient.auth.getUser()
  if (authError || !user) {
    return new Response(JSON.stringify({ error: 'Ungültige Session' }), {
      status: 401,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  }

  // Admin client for user deletion
  // Deleting the auth user triggers ON DELETE CASCADE → profiles → all tables
  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  // Photos first: the database cascade does not reach Storage, and once the
  // account is gone nobody can find out whose files these were. If this fails
  // the account stays, so the user can simply try again.
  try {
    await deletePhotos(adminClient, user.id)
  } catch (error) {
    console.error('[delete-account] photos', error)
    return new Response(JSON.stringify({ error: 'Fotos konnten nicht gelöscht werden' }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  }

  const { error: deleteError } = await adminClient.auth.admin.deleteUser(user.id)
  if (deleteError) {
    return new Response(JSON.stringify({ error: deleteError.message }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    })
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })
})
