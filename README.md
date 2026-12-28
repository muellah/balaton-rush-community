# Balaton Rush community corrections

[Play Balaton Rush](https://balaton-rush.netlify.app/) · [Data sources and licenses](https://balaton-rush.netlify.app/forrasok.html)

Know a corner of Lake Balaton well? Tell us where you were looking from, what you saw in the game and what the real place looks like. Reports in English or Hungarian are welcome.

## Report an issue without writing code

Open **Issues → New issue** and choose a map correction or a gameplay report. Include the date of your observation and mark any uncertain details. A firsthand description or a public reference link is enough. Everything here is public. Leave out personal information, private photos and material you do not have permission to publish.

## Send a correction by pull request

1. Copy the [example](corrections/example.json) to a new file under `corrections/`, for example `corrections/akali-steps.json`.
2. Keep `v` at 1. Describe the location in `place`, the proposed change in `change` and your evidence in `source`. Optional fields are `date`, an object `id`, and the numeric WGS84 pair `lat` and `lon`. Use one location per file.
3. You can use the GitHub web editor or check your file locally with `node validate.cjs corrections/akali-steps.json`.
4. Open a pull request. Maintainers review the evidence, edit custom models by hand and test the result in the game. Accepting a submission does not automatically publish it.

Already have a version 1 house editor export? You can submit up to 50 houses in a JSON file of at most 64 KiB. Keep the exported coordinates intact. Remove private filenames from the optional photo field and check all reference fields before submitting. Submit only JSON data. Use an issue to propose a new model.
