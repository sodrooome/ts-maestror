## ts-maestror

Maestror (mobile automation testing orchestrator) were internal tools that had general purposes to streamline the automation testing that was carried out within MauKerja Malaysia mobile apps team, from running the script, generating testing reports and sending the report towards Lark's respective group.

## Why we built this?

When it comes to the report generation at least in our cases, we have found that Maestro's report generation is not very robust and reliable. This means that the most crucial aspect of the feasibility of the automation testing report itself is none of the results are ever delivered to the particular group. Maestro reports are only generated in two options at the moment: first, as HTML reports, which somewhat lack information and cannot be fully customized to meet our needs and second, as XML reports

Furthermore, when you wish to run specific test suites within the parent directory, Maestro has a limitation that prevents some test suites from being executed. If you must run any of the test suites, you must, by all means, prompt a maestro command one at a time and repeat the process anytime you wish to run them again. In order to prevent oneself from performing repetitive actions, we require a customized script (in this case, we developed CLI script) that functions as a collection Maestro command.

To have a better understanding about this project, you may refer to this illustration:

![images/ts-maestror.png](images/ts-maestror.png)

## Prerequisites
- Node.js v18+  
- TypeScript v5+
- Maestro installed and accessible in your PATH (you may refer to to the [Maestro official documentation](https://maestro.mobile.dev/))  
- A connected Android/iOS device or emulator

## How to run this

You may clone the automation testing repository itself, since the maestror itself contains in the repository itself. Once you have cloned the repository, you also need to install all the required dependencies. Once everything is set up, you can begin running this script. Make sure your device is connected to your laptop or machine beforehand. Otherwise, Maestro and the script won't be able to run properly. 

There are two ways to run the script:

**Run the script with interactive mode**

```bash
# build the project first
npx tsc

# run the script
npx ts-node src/main.ts
```

You'll be prompted to choose the environment to send the report to, and the command to run. The environment is either `dev` or `prod`, and the command to run Maestro with is the number of the test suite you wish to run. All available maestro commands are listed in the `command.ts` file, so depending on the argument you provide, the script will run the corresponding command to execute the test suite and send the report to the specified environment.

```bash
# run the script with the specified environment in production and the specified command
npx ts-node src/main.ts prod 2

# run the script with the specified environment in development and the specified command
npx ts-node src/main.ts dev 1
```

**Additional Informations**

- Initially, if you want to run the script, you need to have or at least install the MauKerja Malaysia mobile apps in your device. Whether downloaded from the Google Play or AppStore, depends on your device
- Once you have the mobile apps installed, you also need to write your own test suites in order to run the script. I don't provide any test suites in this repository since it's strictly confidential. But, you can refer to the [Maestro official documentation](https://maestro.mobile.dev/) to learn how to write test suites
- This also applies to the configuration of Lark Webhooks. You need to create a webhook in Lark respectively, and then you can use the webhook URL to send the report to the respective group

## License

Do anything with this code, but all copyrights and authorships belong to [MauKerja Malaysia](https://maukerja.my/).



