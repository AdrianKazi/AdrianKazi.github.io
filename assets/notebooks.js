// Notebook index shown in the preview panel. Paths are relative to each repo's main branch.
window.NOTEBOOKS = {
 "LLMs-PyTorch": [
  {
   "name": "Tokenization",
   "items": [
    [
     "Text to tokens, preparing text and byte-pair encoding",
     "01_02_03_LLMs_Tokenization_Parsing_Text_to_Numbered_Tokens_Preparing_Text_for_Tokenization_and_Byte-Pair_Encoding_Algorithms.ipynb"
    ],
    [
     "GPT-4 tokenizer",
     "04_LLMs_Tokenization_ChatGPT4_Tokenizer.ipynb"
    ],
    [
     "BERT Tokenizer",
     "05_LLMs_Tokenization_BERT_Tokenizer.ipynb"
    ],
    [
     "Translation between Tokenizers",
     "06_LLMs_Tokenization_Translation_between_Tokenizers.ipynb"
    ]
   ]
  },
  {
   "name": "Embeddings",
   "items": [
    [
     "GloVe",
     "07_LLMs_Embeddings_GloVe.ipynb"
    ],
    [
     "GPT-2 and BERT",
     "08_LLMs_Embeddings_GPT2_and_BERT.ipynb"
    ],
    [
     "Cosine Similarity",
     "09_LLMs_Embeddings_Cosine_Similarity.ipynb"
    ],
    [
     "Unembeddings",
     "10_LLMs_Embeddings_Unembeddings.ipynb"
    ],
    [
     "Positional Embeddings",
     "11_LLMs_Embeddings_Positional_Embeddings.ipynb"
    ],
    [
     "Exploring Positional Embeddings",
     "12_LLMs_Embeddings_Exploring_Positional_Embeddings.ipynb"
    ],
    [
     "Training Embeddings",
     "13_LLMs_Embeddings_Training_Embeddings.ipynb"
    ]
   ]
  },
  {
   "name": "Building a GPT",
   "items": [
    [
     "Model 1: Embedding and Unembedding",
     "14_LLMs_Model_1_Embedding_and_Unembedding_Model_1.ipynb"
    ],
    [
     "Model 1: nn.Embedding vs nn.Linear",
     "15_LLMs_Model_1_nn.Embedding_vs_nn.Linear.ipynb"
    ],
    [
     "Model 1: ReLU vs GELU",
     "16_LLMs_Model_1_ReLU_vs_GELU.ipynb"
    ],
    [
     "Model 1: Softmax",
     "17_LLMs_Model_1_Softmax.ipynb"
    ],
    [
     "Model 1: torch.multinomial",
     "18_LLMs_Model_1_torch.multinomial.ipynb"
    ],
    [
     "Model 1: Softmax overview",
     "19_LLMs_Model_1_Softmax_overview.ipynb"
    ],
    [
     "Model 1: Matrix Norm",
     "20_LLMs_Model_1_Matrix_Norm.ipynb"
    ],
    [
     "Model 2: Position Embedding Layernorm Tied Output Temperature",
     "21_LLMs_Model_2_Position_Embedding_Layernorm_Tied_Output_Temperature.ipynb"
    ],
    [
     "Model 3: Temporal Causality",
     "22_LLMs_Model_3_Temporal_Causality.ipynb"
    ],
    [
     "Model 3: Attention Mechanism",
     "23_LLMs_Model_3_Attention_Mechanism.ipynb"
    ],
    [
     "Model 3: One Attention Head",
     "24_LLMs_Model_3_One_Attention_Head.ipynb"
    ],
    [
     "Model 4: Transformer Block",
     "25_LLMs_Model_4_Transformer_Block.ipynb"
    ],
    [
     "Model 5: Multiple Transformer Blocks",
     "26_LLMs_Model_5_Multiple_Transformer_Blocks.ipynb"
    ],
    [
     "Model 6: Multihead Attention Implementaton",
     "27_LLMs_Model_6_Multihead_Attention_Implementaton.ipynb"
    ],
    [
     "Model 7: Complete GPT on GPU",
     "28_LLMs_Model_7_Complete_GPT_on_GPU.ipynb"
    ],
    [
     "Model 8: Inspecting OpenAI's GPT-2",
     "29_LLMs_Model_8_Inspecting_OpenAI_s_GPT2.ipynb"
    ]
   ]
  },
  {
   "name": "Pretraining",
   "items": [
    [
     "Intro",
     "30_LLMs_Pretrain_Intro.ipynb"
    ],
    [
     "SGD Adam AdamW",
     "31_LLMs_Pretrain_SGD_Adam_AdamW.ipynb"
    ],
    [
     "Model 1",
     "32_LLMs_Pretrain_Model_1.ipynb"
    ],
    [
     "Model 1 with test set",
     "33_LLMs_Pretrain_Model_1_with_Test_Set.ipynb"
    ],
    [
     "Model 1 with GPT-2 embeddings",
     "34_LLMs_Pretrain_Model_1_with_GPT2_Embeddings.ipynb"
    ],
    [
     "Model 5 with modifications",
     "35_LLMs_Pretrain_Model_5_with_Modifications.ipynb"
    ],
    [
     "Custom Loss Function",
     "36_LLMs_Pretrain_Custom_Loss_Function.ipynb"
    ],
    [
     "Train Model to Like some Symbol",
     "37_LLMs_Pretrain_Train_Model_to_Like_some_Symbol.ipynb"
    ],
    [
     "Numerical Scaling Issues",
     "38_LLMs_Pretrain_Numerical_Scaling_Issues.ipynb"
    ],
    [
     "Weights Initialization",
     "39_LLMs_Pretrain_Weights_Initialization.ipynb"
    ],
    [
     "Train Model 5 with Weights Inits",
     "40_LLMs_Pretrain_Train_Model_5_with_Weights_Inits.ipynb"
    ],
    [
     "Dropout",
     "41_LLMs_Pretrain_Dropout.ipynb"
    ],
    [
     "FineWeb Dataset and Model 5 with Dropout",
     "42_LLMs_Pretrain_FineWeb_Dataset_and_Model_5_with_Dropout.ipynb"
    ],
    [
     "What Happens to Unused Tokens",
     "43_LLMs_Pretrain_What_Happens_to_Unused_Tokens.ipynb"
    ]
   ]
  },
  {
   "name": "Fine-tuning",
   "items": [
    [
     "Pretrained GPT-2",
     "44_LLMs_FineTune_Pretrained_GPT-2.ipynb"
    ],
    [
     "Different LR and Its Impact on Fine-tuning",
     "45_LLMs_FineTune_Different_LR_and_Its_Impact_on_FineTuning.ipynb"
    ],
    [
     "Generating Text from Pretrained Models",
     "46_LLMs_FineTune_Generating_Text_from_Pretrained_Models.ipynb"
    ],
    [
     "Maximize the X Factor",
     "47_LLMs_FineTune_Maximize_the_X_Factor.ipynb"
    ],
    [
     "GPT-2 and GPT-Neo on two novels",
     "48_LLMs_FineTune_GPT2_GPTneo_on_2_Novels.ipynb"
    ],
    [
     "Quantify the Alice Edgar Fine-tuning",
     "49_LLMs_FineTune_Quantify_the_Alice_Edgar_FineTuning.ipynb"
    ],
    [
     "Alice Edgar Chat",
     "50_LLMs_FineTune_Alice_Edgar_Chat.ipynb"
    ],
    [
     "Partial Fine-tuning by Freezing Attention",
     "51_LLMs_FineTune_Partial_FineTuning_by_Freezing_Attention.ipynb"
    ],
    [
     "Targeted Freezing",
     "52_LLMs_FineTuning_Targeted_Freezing.ipynb"
    ],
    [
     "PEFT",
     "53_LLMs_FineTuning_PEFT.ipynb"
    ],
    [
     "CodeGen for Code Complition",
     "54_LLMs_FineTuning_CodeGen_for_Code_Complition.ipynb"
    ],
    [
     "BERT for Classification",
     "55_LLMs_FineTuning_BERT_for_Classification.ipynb"
    ],
    [
     "IMDB Sentiment Analysis BERT",
     "56_LLMs_FineTuning_IMDB_Sentiment_Analysis_BERT.ipynb"
    ],
    [
     "Gradient Clipping and Learning Rate Scheduler",
     "57_LLMs_FineTuning_Gradient_Clipping_and_Learning_Rate_Scheduler.ipynb"
    ],
    [
     "Clip Freeze and Schedule BERT",
     "58_LLMs_FineTuning_Clip_Freeze_and_Schedule_BERT.ipynb"
    ],
    [
     "Save and Load Trained Models",
     "59_LLMs_FineTuning_Save_and_Load_Trained_Models.ipynb"
    ],
    [
     "BERT Alice or Edgar",
     "60_LLMs_FineTuning_BERT_Alice_or_Edgar.ipynb"
    ]
   ]
  },
  {
   "name": "Instruction tuning and RLHF",
   "items": [
    [
     "Datasets",
     "61_LLMs_InstructionTuning_Datasets.ipynb"
    ],
    [
     "GPT-2",
     "62_LLMs_InstructionTuning_GPT2.ipynb"
    ],
    [
     "GPT-2 Large",
     "63_LLMs_InstructionTuning_GPT2Large.ipynb"
    ],
    [
     "RLHF",
     "64_LLMs_InstructionTuning_RLHF.ipynb"
    ]
   ]
  },
  {
   "name": "Quantitative evaluation",
   "items": [
    [
     "Basic Information",
     "65_LLMs_QuantEval_Basic_Information.ipynb"
    ],
    [
     "Numerical Issues with Logits",
     "66_LLMs_QuantEval_Numerical_Issues_with_Logits.ipynb"
    ],
    [
     "Perplexity",
     "67_LLMs_QuantEval_Perplexity.ipynb"
    ],
    [
     "Masked Word Prediction Accuracy",
     "68_LLMs_QuantEval_Masked_Word_Prediction_Accuracy.ipynb"
    ],
    [
     "HellaSwag",
     "69_LLMs_QuantEval_HellaSwag.ipynb"
    ],
    [
     "BitsAndBytes",
     "70_LLMs_QuantEval_BitsAndBytes.ipynb"
    ],
    [
     "HellaSwag on Zephyr-7B",
     "71_LLMs_QuantEval_HellaSwag_on_Zephyr_7B.ipynb"
    ],
    [
     "KL Divergence",
     "72_LLMs_QuantEval_KL_Divergence.ipynb"
    ],
    [
     "MAUVE",
     "73_LLMs_QuantEval_MAUVE.ipynb"
    ],
    [
     "MAUVE: GPT-2 small vs large",
     "74_LLMs_QuantEval_MAUVE_GPT_Small_vs_Large.ipynb"
    ]
   ]
  },
  {
   "name": "Qualitative evaluation",
   "items": [
    [
     "Distributions of hidden-state activations",
     "76_LLMs_QualEvals_Distributions_of_Hidden-State_Activations.ipynb"
    ],
    [
     "Heatmaps of Tokens for Qualitative Inspection",
     "77_LLMs_QualEvals_Heatmaps_of_Tokens_for_Qualitative_Inspection.ipynb"
    ],
    [
     "Visualize Single Token Predictions",
     "78_LLMs_QualEvals_Visualize_Single_Token_Predictions.ipynb"
    ]
   ]
  },
  {
   "name": "AI safety",
   "items": [
    [
     "AI safety",
     "79_LLMs_AISafety.ipynb"
    ]
   ]
  },
  {
   "name": "Mech interp: non-causal methods",
   "items": [
    [
     "Advanced Cosine Similarity",
     "80_LLMs_NonCausalMechInterp_Advanced_Cosine_Similarity.ipynb"
    ],
    [
     "t-SNE and DBSCAN",
     "81_LLMs_NonCausalMechInterp_T-SNE_and_DBSCAN.ipynb"
    ]
   ]
  }
 ],
 "DeepLearning-PyTorch": [
  {
   "name": "Gradient descent and ANNs",
   "items": [
    [
     "Gradient Descent Implementation",
     "PyTorch/PyTorch_0_Gradient_Descent_Implementation.ipynb"
    ],
    [
     "ANN for Regression Implementation",
     "PyTorch/PyTorch_1_ANN_for_Regression_Implementation.ipynb"
    ],
    [
     "ANN for Classification Implementation",
     "PyTorch/PyTorch_2_ANN_for_Classification_Implementation.ipynb"
    ],
    [
     "ANN for Multiclassification Implementation",
     "PyTorch/PyTorch_3_ANN_for_Multiclassification_Implementation.ipynb"
    ],
    [
     "ANN Number of Parameters",
     "PyTorch/PyTorch_4_ANN_Number_of_Parameters.ipynb"
    ],
    [
     "ANN Sequential vs Class",
     "PyTorch/PyTorch_5_ANN_Sequential_vs_Class.ipynb"
    ],
    [
     "ANN Breadth vs Depth",
     "PyTorch/PyTorch_6_ANN_Breadth_vs_Depth.ipynb"
    ]
   ]
  },
  {
   "name": "Overfitting and regularization",
   "items": [
    [
     "Overfitting and Cross-Validation",
     "PyTorch/PyTorch_7_OverfittingNCrossVal.ipynb"
    ],
    [
     "Regularization concepts and methods",
     "PyTorch/PyTorch_8_Regularization_Concepts_and_Methods.ipynb"
    ],
    [
     "Training in Mini Batches",
     "PyTorch/PyTorch_9_Regularization_Training_in_Mini_Batches.ipynb"
    ]
   ]
  },
  {
   "name": "Metaparameters",
   "items": [
    [
     "Batch Size",
     "PyTorch/PyTorch_10_Metaparameters_Batch_Size.ipynb"
    ],
    [
     "Normalization",
     "PyTorch/PyTorch_11_Metaparemeters_Normalization.ipynb"
    ],
    [
     "Activation Function",
     "PyTorch/PyTorch_12_Metaparameters_Activation_Function.ipynb"
    ],
    [
     "Copy Paste Edit Challenge",
     "PyTorch/PyTorch_13_Metaparameters_Copy_Paste_Edit_Challenge.ipynb"
    ],
    [
     "Loss Functions",
     "PyTorch/PyTorch_14_Metaparameters_Loss_Functions.ipynb"
    ],
    [
     "Multioutput ANN practice",
     "PyTorch/PyTorch_15_Metaparameters_Multioutput_ANN_practice.ipynb"
    ],
    [
     "Optimizers: SGD (Vanilla, Mini Batch, Momentum)",
     "PyTorch/PyTorch_16_Metaparameters_Optimizers_SGD_(Vanila, Mini_Batch, Momentum).ipynb"
    ],
    [
     "Optimizers: RMSprop Adam",
     "PyTorch/PyTorch_17_Metaparameters_Optimizers_RMSprop_Adam.ipynb"
    ],
    [
     "Optimizers: Learning Rate Experiment",
     "PyTorch/PyTorch_18_Metaparameters_Optimizers_Learning_Rate_Experiment.ipynb"
    ],
    [
     "Optimizers: L2 Regularization Experiment on Adam Optimizer",
     "PyTorch/PyTorch_19_Metaparameters_Optimizers_L2_Regulization_Experiment_on_Adam_Optimizer.ipynb"
    ],
    [
     "Learning Rate Decay",
     "PyTorch/PyTorch_20_Metaparameters_Learning_Rate_Decay.ipynb"
    ]
   ]
  },
  {
   "name": "FFNs on MNIST",
   "items": [
    [
     "Classification",
     "PyTorch/PyTorch_21_FFN_MNIST_Classification.ipynb"
    ],
    [
     "Distribution of Weights Pre- and Post-Learning",
     "PyTorch/PyTorch_22_FFN_MNIST_Distribution_of_Weights_Pre-_and_Post-Learning.ipynb"
    ],
    [
     "Model Depth vs Breadth Experiment",
     "PyTorch/PyTorch_23_FFN_MNIST_Model_Depth_vs_Breadth_Experiment.ipynb"
    ],
    [
     "Optimizers: Learning Rate Experiment",
     "PyTorch/PyTorch_24_FFN_MNIST_Optimizers_Learning_Rate_Experiment.ipynb"
    ],
    [
     "Scrambled MNIST",
     "PyTorch/PyTorch_25_FFN_MNIST_Scrambled_MNIST.ipynb"
    ],
    [
     "Shifted MNIST",
     "PyTorch/PyTorch_26_FFN_MNIST_Shifted_MNIST.ipynb"
    ]
   ]
  },
  {
   "name": "Data",
   "items": [
    [
     "Data Size and Network Size",
     "PyTorch/PyTorch_27_Data_Data_Size_and_Network_Size.ipynb"
    ],
    [
     "Dataset Dataloader",
     "PyTorch/PyTorch_28_Data_Dataset_Dataloader.ipynb"
    ],
    [
     "Unbalanced Data",
     "PyTorch/PyTorch_29_Data_Unbalanced_Data.ipynb"
    ],
    [
     "Oversampling and Augmentation",
     "PyTorch/PyTorch_30_Data_Oversampling_and_Augmentation.ipynb"
    ],
    [
     "Data Feature Augmentation",
     "PyTorch/PyTorch_32_Data_Data_Feature_Augmentation.ipynb"
    ],
    [
     "4 Ways of Getting Data into Colab",
     "PyTorch/PyTorch_33_Data_4_Ways_of_Getting_Data_into_Colab.ipynb"
    ],
    [
     "Save Model",
     "PyTorch/PyTorch_34_Data_Save_Model.ipynb"
    ]
   ]
  },
  {
   "name": "Measuring performance",
   "items": [
    [
     "Accuracy Precision Recall F1",
     "PyTorch/PyTorch_35_Measures_Accuracy_Precission_Recall_F1.ipynb"
    ],
    [
     "Computation Time",
     "PyTorch/PyTorch_36_Measures_Computation_Time.ipynb"
    ]
   ]
  },
  {
   "name": "Weights",
   "items": [
    [
     "Initialization and Investigation",
     "PyTorch/PyTorch_37_Weights_Initialization_and_Investigation.ipynb"
    ],
    [
     "Gaussian Initialization Experiment",
     "PyTorch/PyTorch_38_Weights_Gaussian_Initialization_Experiment.ipynb"
    ],
    [
     "Xavier and Kaiming Initializations",
     "PyTorch/PyTorch_39_Weights_Xavier_and_Kaiming_Initializations.ipynb"
    ],
    [
     "Xavier and Kaiming Performance",
     "PyTorch/PyTorch_40_Weights_Xavier_and_Kaiming_Performance.ipynb"
    ],
    [
     "Identically Random Weights",
     "PyTorch/PyTorch_41_Weights_Identically_Random_Weights.ipynb"
    ],
    [
     "Freezing Weights During Learning",
     "PyTorch/PyTorch_42_Weights_Freezing_Weights_During_Learning.ipynb"
    ],
    [
     "Track Changes",
     "PyTorch/PyTorch_43_Weights_Track_Changes.ipynb"
    ]
   ]
  },
  {
   "name": "Autoencoders",
   "items": [
    [
     "Denoising MNIST",
     "PyTorch/PyTorch_44_Autoencoders_Denoising_MNIST.ipynb"
    ],
    [
     "Occlusion",
     "PyTorch/PyTorch_45_Autoencoders_for_Occlusion.ipynb"
    ],
    [
     "Latent Code of MNIST",
     "PyTorch/PyTorch_46_Autoencoders_Latent_Code_of_MNIST.ipynb"
    ],
    [
     "Tied weights",
     "PyTorch/PyTorch_47_Autoencoders_with_Tied_Weights.ipynb"
    ]
   ]
  },
  {
   "name": "GPU",
   "items": [
    [
     "Models on GPU Implementation",
     "PyTorch/PyTorch_48_Models_on_GPU_Implementation.ipynb"
    ]
   ]
  },
  {
   "name": "CNNs",
   "items": [
    [
     "Convolution Concepts",
     "PyTorch/PyTorch_49_CNN_Convolution_Concepts.ipynb"
    ],
    [
     "Canonical Architecture",
     "PyTorch/PyTorch_50_CNN_Canonical_Architecture.ipynb"
    ],
    [
     "Gaussian blurs: Filters and Feature Maps",
     "PyTorch/PyTorch_51_CNN_Gaussian_Blurs_Filters_and_Feature_Maps.ipynb"
    ],
    [
     "Gaussian blurs: Soft-coded Model",
     "PyTorch/PyTorch_52_CNN_Gaussian_Blurs_SoftCoded_Model.ipynb"
    ],
    [
     "Gaussian blurs: Fully Connected Layers Experiment",
     "PyTorch/PyTorch_53_CNN_Gaussian_Blurs_Fully_Connected_Layers_Experiment.ipynb"
    ],
    [
     "Gaussian blurs: Additional Experiments",
     "PyTorch/PyTorch_54_CNN_Gaussian_Blurs_Additional_Experiments.ipynb"
    ],
    [
     "Gaussian blurs: Custom Losses",
     "PyTorch/PyTorch_55_CNN_Gaussian_Blurs_Custom_Losses.ipynb"
    ],
    [
     "Gaussian Parameters",
     "PyTorch/PyTorch_56_CNN_Gaussin_Parameters.ipynb"
    ],
    [
     "EMNIST Dataset",
     "PyTorch/PyTorch_57_CNN_EMNIST_Dataset.ipynb"
    ]
   ]
  },
  {
   "name": "Transfer learning",
   "items": [
    [
     "MNIST to FMNIST",
     "PyTorch/PyTorch_58_Transfer_Learning_MNIST_to_FMNIST.ipynb"
    ],
    [
     "Autoencoder Transfer Learning to Classification Model",
     "PyTorch/PyTorch_59_Transfer_Learning_Autoencoder_Transfer_Learning_to_Classification_Model.ipynb"
    ]
   ]
  },
  {
   "name": "RNNs, LSTM and GRU",
   "items": [
    [
     "RNN Class",
     "PyTorch/PyTorch_60_RNN_RNN_Class.ipynb"
    ],
    [
     "Sin Wave Extrapolation",
     "PyTorch/PyTorch_61_RNN_Sin_Wave_Extrapolation.ipynb"
    ],
    [
     "LSTM and GRU",
     "PyTorch/PyTorch_62_LSTM_and_GRU.ipynb"
    ],
    [
     "Lorem ipsum",
     "PyTorch/PyTorch_63_RNN_LoremIpsum.ipynb"
    ]
   ]
  },
  {
   "name": "Projects",
   "items": [
    [
     "CNN Psychometric Functions",
     "Projects/CNN_Psychometric_Functions.ipynb"
    ],
    [
     "Classification FMNIST",
     "Projects/Classification_FMNIST.ipynb"
    ],
    [
     "Classification and CNN Autoencoder CIFAR10",
     "Projects/Classification_and_CNN_Autoencoder_CIFAR10.ipynb"
    ],
    [
     "Deep Learning Multiplication Calculator",
     "Projects/Deep_Learning_Multiplication_Calculator.ipynb"
    ],
    [
     "FFN for Missing Data Interpolation",
     "Projects/FFN_for_Missing_Data_Interpolation.ipynb"
    ],
    [
     "Pretrained Autoencoder Transfer to Classification Model",
     "Projects/Pretrained_Autoencoder_Transfer_to_Classification_Model.ipynb"
    ],
    [
     "Transfer Learning ResNet-18 And VGG-16",
     "Projects/Transfer_Learning_ResNet-18_And_VGG-16.ipynb"
    ]
   ]
  }
 ]
};
