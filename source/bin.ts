import arrangePackageData from './index.js'
import { readJSON, writeJSON } from '@bevry/jsonfile'

/**
 * Arrange the properties of one or more package.json files in place.
 * When no path is provided, ./package.json is used.
 */
async function main() {
	const paths = process.argv.slice(2)
	const targets = paths.length > 0 ? paths : ['package.json']

	for (const target of targets) {
		const data = (await readJSON(target)) as object
		const arranged = arrangePackageData(data)
		await writeJSON(target, arranged)
		console.log(`arranged: ${target}`)
	}
}

main().catch((err) => {
	console.error(err)
	process.exit(1)
})
