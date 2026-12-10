// Same image as /media/<kind>/<id>/<v>, with a descriptive file name as the last
// segment (e.g. /media/post-cover/3/ab12cd34ef56/seo-cost-in-nepal.webp) so image
// search sees a meaningful URL. The name itself is ignored.
export { GET } from "../route"

export const revalidate = false
export const dynamicParams = true

export async function generateStaticParams() {
  return []
}
